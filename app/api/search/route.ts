import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/auth';
import { db } from '@/lib/db';
import { semanticSearch } from '@/lib/services/embedding-service';
import { generateRAGResponse } from '@/lib/services/ai-analyzer';
import { logAudit } from '@/lib/services/audit-logger';

export async function POST(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const { query, topK = 5 } = await request.json();

    if (!query || typeof query !== 'string') {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 });
    }

    const startTime = Date.now();

    // Fetch all embeddings for user's documents
    const embeddings = await db.documentEmbedding.findMany({
      where: {
        document: {
          userId: auth.user.role === 'ADMIN' ? undefined : auth.user.userId,
        },
      },
      select: {
        embedding: true,
        chunkText: true,
        documentId: true,
        chunkIndex: true,
        document: {
          select: { id: true, originalName: true, documentType: true },
        },
      },
    });

    if (embeddings.length === 0) {
      return NextResponse.json({
        results: [],
        answer: 'No documents have been uploaded and processed yet. Please upload documents first to enable semantic search.',
        searchTime: 0,
      });
    }

    const searchResults = await semanticSearch(
      query,
      embeddings.map((e) => ({
        embedding: e.embedding as number[],
        chunkText: e.chunkText,
        documentId: e.documentId,
        chunkIndex: e.chunkIndex,
      })),
      topK
    );

    // Generate RAG response from top results
    const relevantChunks = searchResults.map((r) => r.chunkText);
    const answer = await generateRAGResponse(query, relevantChunks);

    const searchTime = (Date.now() - startTime) / 1000;

    // Enrich results with document info
    const enrichedResults = searchResults.map((r) => {
      const emb = embeddings.find((e) => e.documentId === r.documentId && e.chunkIndex === r.chunkIndex);
      return {
        ...r,
        documentName: emb?.document?.originalName || 'Unknown',
        documentType: emb?.document?.documentType || 'OTHER',
      };
    });

    await logAudit({
      userId: auth.user.userId,
      action: 'SEARCH_QUERY',
      resource: 'search',
      details: { query, resultCount: searchResults.length, searchTime },
    });

    return NextResponse.json({
      results: enrichedResults,
      answer,
      searchTime,
    });
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json({ error: 'Search failed' }, { status: 500 });
  }
}
