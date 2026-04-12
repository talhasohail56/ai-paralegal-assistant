import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/auth';
import { db } from '@/lib/db';
import { analyzeDocument } from '@/lib/services/ai-analyzer';
import { logAudit } from '@/lib/services/audit-logger';

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const document = await db.document.findUnique({ where: { id: params.id } });

    if (!document) {
      return NextResponse.json({ error: 'Document not found' }, { status: 404 });
    }

    if (document.userId !== auth.user.userId && !['ADMIN', 'LAWYER'].includes(auth.user.role)) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 });
    }

    if (!document.extractedText) {
      return NextResponse.json({ error: 'Document text not yet extracted' }, { status: 400 });
    }

    const startTime = Date.now();
    const analysis = await analyzeDocument(document.extractedText);
    const processingTime = (Date.now() - startTime) / 1000;

    // Clear old analysis data and store new
    await db.clause.deleteMany({ where: { documentId: params.id } });
    await db.risk.deleteMany({ where: { documentId: params.id } });

    if (analysis.clauses.length > 0) {
      await db.clause.createMany({
        data: analysis.clauses.map((c) => ({
          documentId: params.id,
          clauseType: c.clauseType,
          text: c.text,
          startPos: c.startPos || 0,
          endPos: c.endPos || 0,
          confidence: c.confidence || 0.8,
        })),
      });
    }

    if (analysis.risks.length > 0) {
      await db.risk.createMany({
        data: analysis.risks.map((r) => ({
          documentId: params.id,
          severity: (['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'].includes(r.severity) ? r.severity : 'MEDIUM') as 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL',
          category: r.category || 'general',
          description: r.description || '',
          clause: r.clause || null,
          suggestion: r.suggestion || null,
          confidence: r.confidence || 0.7,
        })),
      });
    }

    await db.document.update({
      where: { id: params.id },
      data: {
        status: 'ANALYZED',
        summary: analysis.summary,
        analysisResult: analysis as object,
        riskScore: analysis.riskScore,
        processingTime,
      },
    });

    await logAudit({
      userId: auth.user.userId,
      action: 'DOCUMENT_ANALYZE',
      resource: 'document',
      resourceId: params.id,
      details: { processingTime, riskScore: analysis.riskScore },
    });

    return NextResponse.json({ success: true, analysis, processingTime });
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json({ error: 'Analysis failed' }, { status: 500 });
  }
}
