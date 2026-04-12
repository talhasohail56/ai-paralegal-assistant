import { rateLimit, sanitizeInput, sanitizeHTML, sanitizeFileName, sanitizeSQL } from '@/lib/security';

describe('Security Module', () => {
  describe('rateLimit', () => {
    it('should allow requests within the limit', () => {
      const result = rateLimit('test-user-1', 5, 60000);
      expect(result.allowed).toBe(true);
      expect(result.remaining).toBe(4);
    });

    it('should track request counts', () => {
      const id = 'test-user-2';
      rateLimit(id, 3, 60000);
      rateLimit(id, 3, 60000);
      const result = rateLimit(id, 3, 60000);
      expect(result.allowed).toBe(true);
      expect(result.remaining).toBe(0);
    });

    it('should block requests over the limit', () => {
      const id = 'test-user-3';
      rateLimit(id, 2, 60000);
      rateLimit(id, 2, 60000);
      const result = rateLimit(id, 2, 60000);
      expect(result.allowed).toBe(false);
      expect(result.remaining).toBe(0);
    });
  });

  describe('sanitizeInput', () => {
    it('should remove HTML tags', () => {
      expect(sanitizeInput('<script>alert("xss")</script>')).toBe('scriptalert("xss")/script');
    });

    it('should remove javascript: protocol', () => {
      expect(sanitizeInput('javascript:alert(1)')).toBe('alert(1)');
    });

    it('should remove event handlers', () => {
      expect(sanitizeInput('onerror=alert(1)')).toBe('alert(1)');
    });

    it('should trim whitespace', () => {
      expect(sanitizeInput('  hello  ')).toBe('hello');
    });

    it('should preserve normal text', () => {
      expect(sanitizeInput('This is a normal legal question about contracts.')).toBe(
        'This is a normal legal question about contracts.'
      );
    });
  });

  describe('sanitizeHTML', () => {
    it('should escape HTML entities', () => {
      expect(sanitizeHTML('<script>')).toBe('&lt;script&gt;');
    });

    it('should escape quotes', () => {
      expect(sanitizeHTML('"hello"')).toBe('&quot;hello&quot;');
    });

    it('should escape ampersands', () => {
      expect(sanitizeHTML('a & b')).toBe('a &amp; b');
    });
  });

  describe('sanitizeFileName', () => {
    it('should remove special characters', () => {
      expect(sanitizeFileName('file<name>.pdf')).toBe('file_name_.pdf');
    });

    it('should prevent directory traversal', () => {
      const result = sanitizeFileName('../../../etc/passwd');
      expect(result).not.toContain('..');
      expect(result).not.toContain('/');
    });

    it('should truncate long names', () => {
      const longName = 'a'.repeat(300) + '.pdf';
      expect(sanitizeFileName(longName).length).toBeLessThanOrEqual(255);
    });

    it('should preserve valid filenames', () => {
      expect(sanitizeFileName('contract-v2.pdf')).toBe('contract-v2.pdf');
    });
  });

  describe('sanitizeSQL', () => {
    it('should remove SQL injection characters', () => {
      expect(sanitizeSQL("'; DROP TABLE users; --")).toBe(' DROP TABLE users --');
    });

    it('should preserve normal input', () => {
      expect(sanitizeSQL('normal query text')).toBe('normal query text');
    });
  });
});
