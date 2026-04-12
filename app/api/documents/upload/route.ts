import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { authenticateRequest } from '@/lib/auth';
import { db } from '@/lib/db';
import { processDocument, splitTextIntoChunks } from '@/lib/services/document-processor';
import { generateEmbeddings } from '@/lib/services/embedding-service';
import { analyzeDocument } from '@/lib/services/ai-analyzer';
import { logAudit } from '@/lib/services/audit-logger';
import { v4 as uuidv4 } from 'uuid';

const MAX_FILE_SIZE = 20 * 1024 * 1024; // 20MB
const ALLOWED_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/msword',
];

export async function POST(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Validate file type
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: 'Invalid file type. Only PDF and DOCX files are allowed.' },
        { status: 400 }
      );
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: 'File too large. Maximum size is 20MB.' },
        { status: 400 }
      );
    }

    // Save file to disk
    const uploadsDir = join(process.cwd(), 'uploads');
    await mkdir(uploadsDir, { recursive: true });

    const fileId = uuidv4();
    const ext = file.name.split('.').pop() || 'pdf';
    const fileName = `${fileId}.${ext}`;
    const filePath = join(uploadsDir, fileName);

    const bytes = await file.arrayBuffer();
    await writeFile(filePath, Buffer.from(bytes));

    // Create document record
    const document = await db.document.create({
      data: {
        userId: auth.user.userId,
        originalName: file.name,
        storagePath: filePath,
        mimeType: file.type,
        fileSize: file.size,
        status: 'PROCESSING',
      },
    });

    await logAudit({
      userId: auth.user.userId,
      action: 'DOCUMENT_UPLOAD',
      resource: 'document',
      resourceId: document.id,
      details: { fileName: file.name, fileSize: file.size },
    });

    // Process document asynchronously (extract text, analyze, embed)
    processDocumentAsync(document.id, filePath, file.type, auth.user.userId).catch(console.error);

    return NextResponse.json({
      success: true,
      document: {
        id: document.id,
        originalName: document.originalName,
        status: document.status,
        fileSize: document.fileSize,
        createdAt: document.createdAt,
      },
    }, { status: 201 });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Failed to upload document' }, { status: 500 });
  }
}

async function processDocumentAsync(
  documentId: string,
  filePath: string,
  mimeType: string,
  userId: string
) {
  const startTime = Date.now();

  try {
    // Step 1: Extract text
    const processed = await processDocument(filePath, mimeType);

    await db.document.update({
      where: { id: documentId },
      data: {
        extractedText: processed.text,
        pageCount: processed.pageCount,
      },
    });

    // Step 2: AI Analysis (clauses, risks, summary)
    const analysis = await analyzeDocument(processed.text);

    // Step 3: Store clauses
    if (analysis.clauses.length > 0) {
      await db.clause.createMany({
        data: analysis.clauses.map((c) => ({
          documentId,
          clauseType: c.clauseType,
          text: c.text,
          startPos: c.startPos || 0,
          endPos: c.endPos || 0,
          confidence: c.confidence || 0.8,
        })),
      });
    }

    // Step 4: Store risks
    if (analysis.risks.length > 0) {
      await db.risk.createMany({
        data: analysis.risks.map((r) => ({
          documentId,
          severity: (['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'].includes(r.severity)
            ? r.severity
            : 'MEDIUM') as 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL',
          category: r.category || 'general',
          description: r.description || '',
          clause: r.clause || null,
          suggestion: r.suggestion || null,
          confidence: r.confidence || 0.7,
        })),
      });
    }

    // Step 5: Generate embeddings
    const chunks = splitTextIntoChunks(processed.text);
    try {
      const embeddings = await generateEmbeddings(chunks);
      if (embeddings.length > 0) {
        await db.documentEmbedding.createMany({
          data: embeddings.map((e) => ({
            documentId,
            chunkIndex: e.chunkIndex,
            chunkText: e.chunkText,
            embedding: e.embedding,
          })),
        });
      }
    } catch (embErr) {
      console.error('Embedding generation failed:', embErr);
    }

    const processingTime = (Date.now() - startTime) / 1000;

    // Step 6: Update document as analyzed
    await db.document.update({
      where: { id: documentId },
      data: {
        status: 'ANALYZED',
        summary: analysis.summary,
        analysisResult: analysis as object,
        riskScore: analysis.riskScore,
        documentType: (['CONTRACT', 'NDA', 'RENTAL_AGREEMENT', 'LEGAL_BRIEF', 'COMPLIANCE_REPORT', 'OTHER'].includes(analysis.documentType)
          ? analysis.documentType
          : 'OTHER') as 'CONTRACT' | 'NDA' | 'RENTAL_AGREEMENT' | 'LEGAL_BRIEF' | 'COMPLIANCE_REPORT' | 'OTHER',
        processingTime,
      },
    });

    await logAudit({
      userId,
      action: 'DOCUMENT_ANALYZE',
      resource: 'document',
      resourceId: documentId,
      details: { processingTime, riskScore: analysis.riskScore, clauseCount: analysis.clauses.length },
    });
  } catch (error) {
    console.error('Document processing failed:', error);
    await db.document.update({
      where: { id: documentId },
      data: { status: 'FAILED' },
    });
  }
}
