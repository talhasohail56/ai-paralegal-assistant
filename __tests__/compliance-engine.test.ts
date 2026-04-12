import { runRuleBasedCompliance } from '@/lib/services/compliance-engine';

// Mock the db module
jest.mock('@/lib/db', () => ({
  db: {
    complianceRule: {
      findMany: jest.fn().mockResolvedValue([]),
    },
  },
}));

describe('Compliance Engine', () => {
  describe('runRuleBasedCompliance', () => {
    it('should detect confidentiality clauses', async () => {
      const text = 'All confidential information shared between parties must be kept private.';
      const results = await runRuleBasedCompliance(text);
      const confidentialityRule = results.find(r => r.ruleName === 'Confidentiality Clause');
      expect(confidentialityRule).toBeDefined();
      expect(confidentialityRule?.status).toBe('COMPLIANT');
    });

    it('should detect missing clauses', async () => {
      const text = 'This is a simple agreement between two parties about selling goods.';
      const results = await runRuleBasedCompliance(text);
      const forceRule = results.find(r => r.ruleName === 'Force Majeure');
      expect(forceRule).toBeDefined();
      expect(forceRule?.status).toBe('NON_COMPLIANT');
    });

    it('should detect termination clauses', async () => {
      const text = 'Either party may terminate this agreement with 30 days written notice.';
      const results = await runRuleBasedCompliance(text);
      const terminationRule = results.find(r => r.ruleName === 'Termination Clause');
      expect(terminationRule).toBeDefined();
      expect(terminationRule?.status).toBe('COMPLIANT');
    });

    it('should detect governing law clauses', async () => {
      const text = 'This agreement shall be governed by the laws of the State of California.';
      const results = await runRuleBasedCompliance(text);
      const govLaw = results.find(r => r.ruleName === 'Governing Law');
      expect(govLaw?.status).toBe('COMPLIANT');
    });

    it('should detect data protection clauses', async () => {
      const text = 'The company processes personal data in compliance with GDPR requirements.';
      const results = await runRuleBasedCompliance(text);
      const dataRule = results.find(r => r.ruleName === 'Data Protection');
      expect(dataRule?.status).toBe('COMPLIANT');
    });

    it('should return confidence scores between 0 and 1', async () => {
      const text = 'A standard contract with indemnification and arbitration clauses.';
      const results = await runRuleBasedCompliance(text);
      for (const result of results) {
        expect(result.confidenceScore).toBeGreaterThanOrEqual(0);
        expect(result.confidenceScore).toBeLessThanOrEqual(1);
      }
    });

    it('should check all built-in rules', async () => {
      const text = 'Basic document text';
      const results = await runRuleBasedCompliance(text);
      expect(results.length).toBeGreaterThanOrEqual(10); // At least 10 built-in rules
    });

    it('should detect full compliance in a comprehensive contract', async () => {
      const text = `
        CONFIDENTIALITY: All proprietary information shall be kept confidential.
        TERMINATION: This agreement may be terminated by either party with 30 days notice.
        INDEMNIFICATION: Each party shall indemnify and hold harmless the other.
        GOVERNING LAW: This agreement is governed by the laws of the State of New York.
        FORCE MAJEURE: Neither party shall be liable for failure due to acts of God.
        DATA PROTECTION: All personal data will be processed in accordance with GDPR.
        DISPUTE RESOLUTION: Any disputes shall be resolved through binding arbitration.
        LIMITATION OF LIABILITY: The total liability shall not exceed the contract value.
        INTELLECTUAL PROPERTY: All IP rights remain with the original owner.
        NON-COMPETE: Employee agrees not to compete for a period of 12 months.
      `;
      const results = await runRuleBasedCompliance(text);
      const compliant = results.filter(r => r.status === 'COMPLIANT');
      expect(compliant.length).toBeGreaterThanOrEqual(8);
    });
  });
});
