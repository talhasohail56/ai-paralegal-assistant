import mammoth from 'mammoth';
import { readFile } from 'fs/promises';

export interface ProcessedDocument {
  text: string;
  pageCount: number;
  metadata: Record<string, unknown>;
}

export async function extractTextFromPDF(filePath: string): Promise<ProcessedDocument> {
  const dataBuffer = await readFile(filePath);
  // Dynamic import for pdf-parse
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const pdfParse = require('pdf-parse');
  const data = await pdfParse(dataBuffer);

  return {
    text: data.text,
    pageCount: data.numpages,
    metadata: {
      info: data.info,
      version: data.version,
    },
  };
}

export async function extractTextFromDOCX(filePath: string): Promise<ProcessedDocument> {
  const dataBuffer = await readFile(filePath);
  const result = await mammoth.extractRawText({ buffer: dataBuffer });

  const paragraphs = result.value.split('\n').filter((p) => p.trim());
  const estimatedPages = Math.ceil(paragraphs.length / 40);

  return {
    text: result.value,
    pageCount: estimatedPages,
    metadata: {
      messages: result.messages,
    },
  };
}

export async function processDocument(filePath: string, mimeType: string): Promise<ProcessedDocument> {
  if (mimeType === 'application/pdf') {
    return extractTextFromPDF(filePath);
  } else if (
    mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    mimeType === 'application/msword'
  ) {
    return extractTextFromDOCX(filePath);
  } else {
    throw new Error(`Unsupported file type: ${mimeType}`);
  }
}

export function splitTextIntoChunks(text: string, chunkSize: number = 1000, overlap: number = 200): string[] {
  const chunks: string[] = [];
  let start = 0;

  while (start < text.length) {
    let end = start + chunkSize;

    // Try to break at sentence boundary
    if (end < text.length) {
      const lastPeriod = text.lastIndexOf('.', end);
      const lastNewline = text.lastIndexOf('\n', end);
      const breakPoint = Math.max(lastPeriod, lastNewline);
      if (breakPoint > start + chunkSize / 2) {
        end = breakPoint + 1;
      }
    }

    chunks.push(text.slice(start, end).trim());
    start = end - overlap;
  }

  return chunks.filter((chunk) => chunk.length > 50);
}
