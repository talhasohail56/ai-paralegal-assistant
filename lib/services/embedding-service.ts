// Embedding service using OpenAI
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

export interface EmbeddingResult {
  embedding: number[];
  chunkText: string;
  chunkIndex: number;
}

export async function generateEmbedding(text: string): Promise<number[]> {
  const response = await openai.embeddings.create({
    model: 'text-embedding-3-small',
    input: text,
  });

  return response.data[0].embedding;
}

export async function generateEmbeddings(chunks: string[]): Promise<EmbeddingResult[]> {
  const results: EmbeddingResult[] = [];

  // Process in batches of 20 (OpenAI supports batch embedding)
  const batchSize = 20;
  for (let i = 0; i < chunks.length; i += batchSize) {
    const batch = chunks.slice(i, i + batchSize);

    const response = await openai.embeddings.create({
      model: 'text-embedding-3-small',
      input: batch,
    });

    for (let j = 0; j < response.data.length; j++) {
      results.push({
        embedding: response.data[j].embedding,
        chunkText: batch[j],
        chunkIndex: i + j,
      });
    }
  }

  return results;
}

export function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length) throw new Error('Vectors must be same length');

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < a.length; i++) {
    dotProduct += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }

  const denominator = Math.sqrt(normA) * Math.sqrt(normB);
  if (denominator === 0) return 0;
  return dotProduct / denominator;
}

export async function semanticSearch(
  query: string,
  embeddings: { embedding: number[]; chunkText: string; documentId: string; chunkIndex: number }[],
  topK: number = 5
): Promise<{ chunkText: string; documentId: string; score: number; chunkIndex: number }[]> {
  const queryEmbedding = await generateEmbedding(query);

  const scored = embeddings.map((item) => ({
    chunkText: item.chunkText,
    documentId: item.documentId,
    chunkIndex: item.chunkIndex,
    score: cosineSimilarity(queryEmbedding, item.embedding),
  }));

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, topK);
}
