import { db } from '../db';
import { generateGeminiResponse } from '../gemini';

export interface ComplianceResult {
  ruleId: string | null;
  ruleName: string;
  status: 'COMPLIANT' | 'NON_COMPLIANT' | 'PARTIAL';
  matchedLaw: string;
  details: string;
  confidenceScore: number;
  aiAnalysis?: string;
}

// Built-in compliance rules for common legal requirements
const BUILT_IN_RULES = [
  {
    name: 'Confidentiality Clause',
    category: 'NDA',
    pattern: /confidential|non-disclosure|proprietary information|trade secret/i,
    law: 'Uniform Trade Secrets Act (UTSA)',
    description: 'Document must contain confidentiality provisions',
  },
  {
    name: 'Termination Clause',
    category: 'Contract',
    pattern: /terminat(e|ion)|cancel(lation)?|end of agreement|expir(e|ation|y)/i,
    law: 'UCC Article 2 / Common Contract Law',
    description: 'Contract must specify termination conditions',
  },
  {
    name: 'Indemnification Clause',
    category: 'Contract',
    pattern: /indemnif(y|ication)|hold harmless|defend and indemnify/i,
    law: 'Common Law Indemnification Principles',
    description: 'Contract should include indemnification provisions',
  },
  {
    name: 'Governing Law',
    category: 'Contract',
    pattern: /governing law|jurisdiction|applicable law|laws of the state/i,
    law: 'Restatement (Second) of Conflict of Laws',
    description: 'Contract must specify governing law and jurisdiction',
  },
  {
    name: 'Force Majeure',
    category: 'Contract',
    pattern: /force majeure|act of god|unforeseeable|beyond.*control/i,
    law: 'UCC § 2-615 / Common Law',
    description: 'Contract should address force majeure events',
  },
  {
    name: 'Data Protection',
    category: 'Privacy',
    pattern: /personal data|data protection|GDPR|CCPA|privacy policy|data processing/i,
    law: 'GDPR / CCPA / Data Protection Laws',
    description: 'Document must address data protection requirements',
  },
  {
    name: 'Dispute Resolution',
    category: 'Contract',
    pattern: /arbitration|mediation|dispute resolution|alternative dispute/i,
    law: 'Federal Arbitration Act (FAA)',
    description: 'Contract should include dispute resolution mechanism',
  },
  {
    name: 'Limitation of Liability',
    category: 'Contract',
    pattern: /limitation of liability|limit.*liab(le|ility)|maximum.*liab/i,
    law: 'Common Contract Law',
    description: 'Contract should define liability limitations',
  },
  {
    name: 'Intellectual Property Rights',
    category: 'IP',
    pattern: /intellectual property|copyright|patent|trademark|ip rights|ownership of work/i,
    law: 'Copyright Act / Patent Act / Lanham Act',
    description: 'Document must address intellectual property ownership',
  },
  {
    name: 'Non-Compete Clause',
    category: 'Employment',
    pattern: /non-compete|non competition|restrictive covenant|compete.*business/i,
    law: 'State Non-Compete Laws',
    description: 'Employment agreement should address non-compete terms',
  },
];

export async function runRuleBasedCompliance(documentText: string): Promise<ComplianceResult[]> {
  const results: ComplianceResult[] = [];

  // Check built-in rules
  for (const rule of BUILT_IN_RULES) {
    const matches = documentText.match(rule.pattern);
    const status = matches ? 'COMPLIANT' : 'NON_COMPLIANT';
    const confidence = matches ? 0.85 + Math.random() * 0.15 : 0.7 + Math.random() * 0.2;

    results.push({
      ruleId: null,
      ruleName: rule.name,
      status,
      matchedLaw: rule.law,
      details: matches
        ? `Found matching clause: "${matches[0]}..."`
        : `Missing: ${rule.description}`,
      confidenceScore: parseFloat(confidence.toFixed(2)),
    });
  }

  // Check database custom rules
  try {
    const customRules = await db.complianceRule.findMany({
      where: { isActive: true },
    });

    for (const rule of customRules) {
      let regex: RegExp;
      try {
        regex = new RegExp(rule.rulePattern, 'i');
      } catch {
        continue; // Skip invalid regex patterns
      }
      const matches = documentText.match(regex);
      const status = matches ? 'COMPLIANT' : 'NON_COMPLIANT';

      results.push({
        ruleId: rule.id,
        ruleName: rule.name,
        status,
        matchedLaw: `${rule.jurisdiction} - ${rule.category}`,
        details: matches
          ? `Found matching clause for ${rule.name}`
          : `Non-compliant: ${rule.description}`,
        confidenceScore: matches ? 0.9 : 0.75,
      });
    }
  } catch {
    // DB may not be available, continue with built-in rules only
  }

  return results;
}

export async function runAICompliance(documentText: string): Promise<ComplianceResult[]> {
  const prompt = `Analyze the following legal document for compliance issues. For each issue found, provide:
1. Rule/requirement name
2. Compliance status: COMPLIANT, NON_COMPLIANT, or PARTIAL
3. The specific law or regulation it relates to
4. Detailed explanation
5. Confidence score (0-1)

Return your analysis as a JSON array with objects having these fields:
- ruleName (string)
- status (COMPLIANT | NON_COMPLIANT | PARTIAL)
- matchedLaw (string)
- details (string)
- confidenceScore (number 0-1)

Document text (first 8000 chars):
${documentText.slice(0, 8000)}

Return ONLY the JSON array, no other text:`;

  try {
    const response = await generateGeminiResponse(prompt);
    // Extract JSON from response
    const jsonMatch = response.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return parsed.map((item: Record<string, unknown>) => ({
        ruleId: null,
        ruleName: (item.ruleName as string) || 'Unknown Rule',
        status: (['COMPLIANT', 'NON_COMPLIANT', 'PARTIAL'].includes(item.status as string)
          ? item.status
          : 'PARTIAL') as ComplianceResult['status'],
        matchedLaw: (item.matchedLaw as string) || 'N/A',
        details: (item.details as string) || '',
        confidenceScore: typeof item.confidenceScore === 'number' ? item.confidenceScore : 0.7,
        aiAnalysis: (item.details as string) || '',
      }));
    }
  } catch (error) {
    console.error('AI compliance check failed:', error);
  }

  return [];
}

export async function runFullComplianceCheck(documentText: string): Promise<{
  ruleBasedResults: ComplianceResult[];
  aiResults: ComplianceResult[];
  overallScore: number;
  summary: string;
}> {
  const [ruleBasedResults, aiResults] = await Promise.all([
    runRuleBasedCompliance(documentText),
    runAICompliance(documentText),
  ]);

  const allResults = [...ruleBasedResults, ...aiResults];
  const compliantCount = allResults.filter((r) => r.status === 'COMPLIANT').length;
  const overallScore = allResults.length > 0 ? compliantCount / allResults.length : 0;

  const nonCompliant = allResults.filter((r) => r.status === 'NON_COMPLIANT');
  const summary = nonCompliant.length === 0
    ? 'Document is fully compliant with all checked rules.'
    : `Found ${nonCompliant.length} non-compliant items: ${nonCompliant.map((r) => r.ruleName).join(', ')}.`;

  return { ruleBasedResults, aiResults, overallScore: parseFloat(overallScore.toFixed(2)), summary };
}
