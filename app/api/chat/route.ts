import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/auth';
import { db } from '@/lib/db';
import { generateRAGResponse } from '@/lib/services/ai-analyzer';
import { semanticSearch } from '@/lib/services/embedding-service';
import { generateGeminiResponse, generateContextualLegalResponse } from '@/lib/gemini';
import { logAudit } from '@/lib/services/audit-logger';

export async function POST(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const { message, sessionId, useRAG = true } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    // Get or create chat session
    let session;
    if (sessionId) {
      session = await db.chatSession.findFirst({
        where: { id: sessionId, userId: auth.user.userId },
      });
    }

    if (!session) {
      session = await db.chatSession.create({
        data: {
          userId: auth.user.userId,
          title: message.slice(0, 50) + (message.length > 50 ? '...' : ''),
        },
      });
    }

    // Store user message
    await db.chatMessage.create({
      data: { sessionId: session.id, role: 'user', content: message },
    });

    let response: string;

    if (useRAG) {
      // Attempt RAG: search embeddings for relevant context
      try {
        const embeddings = await db.documentEmbedding.findMany({
          where: {
            document: { userId: auth.user.userId },
          },
          select: {
            embedding: true,
            chunkText: true,
            documentId: true,
            chunkIndex: true,
          },
        });

        if (embeddings.length > 0) {
          const searchResults = await semanticSearch(
            message,
            embeddings.map((e) => ({
              embedding: e.embedding as number[],
              chunkText: e.chunkText,
              documentId: e.documentId,
              chunkIndex: e.chunkIndex,
            })),
            5
          );

          if (searchResults.length > 0 && searchResults[0].score > 0.3) {
            const relevantChunks = searchResults.map((r) => r.chunkText);
            response = await generateRAGResponse(message, relevantChunks);
          } else {
            response = await generateGeminiResponse(message);
          }
        } else {
          response = await generateGeminiResponse(message);
        }
      } catch {
        response = await generateGeminiResponse(message);
      }
    } else {
      // Get recent chat context
      const recentMessages = await db.chatMessage.findMany({
        where: { sessionId: session.id },
        orderBy: { createdAt: 'desc' },
        take: 10,
      });

      const context = recentMessages
        .reverse()
        .map((m) => `${m.role}: ${m.content}`)
        .join('\n');

      response = await generateContextualLegalResponse(message, context);
    }

    // Store assistant response
    await db.chatMessage.create({
      data: { sessionId: session.id, role: 'assistant', content: response },
    });

    await logAudit({
      userId: auth.user.userId,
      action: 'CHAT_MESSAGE',
      resource: 'chat_session',
      resourceId: session.id,
    });

    return NextResponse.json({
      success: true,
      sessionId: session.id,
      response,
    });
  } catch (error) {
    console.error('Chat error:', error);
    return NextResponse.json({ error: 'Chat failed' }, { status: 500 });
  }
}
