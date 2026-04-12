import { signToken, verifyToken } from '@/lib/auth';

describe('Authentication', () => {
  describe('JWT Token Operations', () => {
    const testPayload = {
      userId: 'test-user-123',
      email: 'test@example.com',
      name: 'Test User',
      role: 'USER',
    };

    it('should sign and verify a token', () => {
      const token = signToken(testPayload);
      expect(token).toBeDefined();
      expect(typeof token).toBe('string');

      const decoded = verifyToken(token);
      expect(decoded.userId).toBe(testPayload.userId);
      expect(decoded.email).toBe(testPayload.email);
      expect(decoded.role).toBe(testPayload.role);
    });

    it('should include all payload fields in the token', () => {
      const token = signToken(testPayload);
      const decoded = verifyToken(token);
      expect(decoded.userId).toBe('test-user-123');
      expect(decoded.email).toBe('test@example.com');
      expect(decoded.name).toBe('Test User');
      expect(decoded.role).toBe('USER');
    });

    it('should fail verification with invalid token', () => {
      expect(() => verifyToken('invalid-token')).toThrow();
    });

    it('should fail verification with tampered token', () => {
      const token = signToken(testPayload);
      const tampered = token.slice(0, -5) + 'xxxxx';
      expect(() => verifyToken(tampered)).toThrow();
    });

    it('should generate different tokens for different payloads', () => {
      const token1 = signToken(testPayload);
      const token2 = signToken({ ...testPayload, userId: 'different-user' });
      expect(token1).not.toBe(token2);
    });

    it('should handle all role types', () => {
      for (const role of ['USER', 'LAWYER', 'ADMIN']) {
        const token = signToken({ ...testPayload, role });
        const decoded = verifyToken(token);
        expect(decoded.role).toBe(role);
      }
    });
  });
});
