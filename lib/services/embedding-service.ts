// Embedding service using Gemini's embedding API
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const EMBEDDING_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/text-embedding-004:embedContent';

export interface EmbeddingResult {
  embedding: number[];
  chunkText: string;
  chunkIndex: number;
}

export async function generateEmbedding(text: string): Promise<number[]> {
  const response = await fetch(`${EMBEDDING_API_URL}?key=${GEMINI_API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'models/text-embedding-004',
      content: {
        parts: [{ text }],
      },
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(`Embedding API error: ${response.status} - ${JSON.stringify(error)}`);
  }

  const data = await response.json();
  return data.embedding.values;
}

export async function generateEmbeddings(chunks: string[]): Promise<EmbeddingResult[]> {
  const results: EmbeddingResult[] = [];

  // Process in batches of 5 to avoid rate limits
  const batchSize = 5;
  for (let i = 0; i < chunks.length; i += batchSize) {
    const batch = chunks.slice(i, i + batchSize);
    const batchResults = await Promise.all(
      batch.map(async (chunk, idx) => {
        const embedding = await generateEmbedding(chunk);
        return {
          embedding,
          chunkText: chunk,
          chunkIndex: i + idx,
        };
      })
    );
    results.push(...batchResults);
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
