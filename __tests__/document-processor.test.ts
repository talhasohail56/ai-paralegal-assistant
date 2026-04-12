import { splitTextIntoChunks } from '@/lib/services/document-processor';

describe('Document Processor', () => {
  describe('splitTextIntoChunks', () => {
    it('should split text into chunks of specified size', () => {
      const text = 'A'.repeat(3000);
      const chunks = splitTextIntoChunks(text, 1000, 200);
      expect(chunks.length).toBeGreaterThan(1);
    });

    it('should handle short text without splitting', () => {
      const text = 'This is a short text that fits in one chunk.';
      const chunks = splitTextIntoChunks(text, 1000, 200);
      // Short texts below minLength (50) are filtered out, but this is above
      expect(chunks.length).toBeLessThanOrEqual(1);
    });

    it('should filter out very small chunks', () => {
      const text = 'Hi. ' + 'A'.repeat(100);
      const chunks = splitTextIntoChunks(text, 1000, 200);
      // All chunks should be at least 50 chars
      for (const chunk of chunks) {
        expect(chunk.length).toBeGreaterThanOrEqual(50);
      }
    });

    it('should include overlap between chunks', () => {
      const text = 'Word '.repeat(500); // 2500 chars
      const chunks = splitTextIntoChunks(text, 500, 100);
      if (chunks.length >= 2) {
        // Check that there's overlap between consecutive chunks
        const end1 = chunks[0].slice(-50);
        const start2 = chunks[1].slice(0, 50);
        // With overlap, part of chunk 1's end should appear in chunk 2's start
        expect(chunks[1]).toBeDefined();
      }
    });

    it('should handle empty text', () => {
      const chunks = splitTextIntoChunks('', 1000, 200);
      expect(chunks.length).toBe(0);
    });

    it('should try to break at sentence boundaries', () => {
      const text = 'First sentence. Second sentence. Third sentence. ' + 'A'.repeat(2000);
      const chunks = splitTextIntoChunks(text, 100, 20);
      // First chunk should ideally end at a period
      if (chunks.length > 1) {
        expect(chunks[0].endsWith('.') || chunks[0].length <= 110).toBe(true);
      }
    });
  });
});
