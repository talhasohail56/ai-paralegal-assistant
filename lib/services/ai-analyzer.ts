import { generateGeminiResponse } from '../gemini';

export interface ClauseExtraction {
  clauseType: string;
  text: string;
  startPos: number;
  endPos: number;
  confidence: number;
}

export interface RiskDetection {
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  category: string;
  description: string;
  clause: string;
  suggestion: string;
  confidence: number;
}

export interface DocumentAnalysisResult {
  summary: string;
  documentType: string;
  clauses: ClauseExtraction[];
  risks: RiskDetection[];
  riskScore: number;
  keyFindings: string[];
}

export async function analyzeDocument(text: string): Promise<DocumentAnalysisResult> {
  const prompt = `Analyze this legal document thoroughly and return a JSON response with:
1. "summary": A comprehensive 3-5 sentence summary
2. "documentType": One of: CONTRACT, NDA, RENTAL_AGREEMENT, LEGAL_BRIEF, COMPLIANCE_REPORT, OTHER
3. "clauses": Array of extracted clauses, each with:
   - "clauseType": e.g. "termination", "confidentiality", "indemnification", "liability", "payment", "dispute_resolution", "force_majeure", "governing_law", "non_compete", "ip_rights"
   - "text": The actual clause text (first 200 chars)
   - "startPos": Approximate character position in document
   - "endPos": End position
   - "confidence": 0-1 confidence score
4. "risks": Array of identified risks, each with:
   - "severity": LOW, MEDIUM, HIGH, or CRITICAL
   - "category": e.g. "missing_clause", "ambiguous_language", "unfavorable_terms", "compliance_risk", "enforcement_risk"
   - "description": Clear description of the risk
   - "clause": The relevant text that poses the risk
   - "suggestion": Actionable recommendation
   - "confidence": 0-1 score
5. "riskScore": Overall risk score 0-100 (100 = highest risk)
6. "keyFindings": Array of 3-5 key findings as strings

Document text (first 10000 chars):
${text.slice(0, 10000)}

Return ONLY valid JSON, no markdown formatting or extra text:`;

  try {
    const response = await generateGeminiResponse(prompt);
    // Extract JSON
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        summary: parsed.summary || 'Analysis completed.',
        documentType: parsed.documentType || 'OTHER',
        clauses: Array.isArray(parsed.clauses) ? parsed.clauses : [],
        risks: Array.isArray(parsed.risks) ? parsed.risks : [],
        riskScore: typeof parsed.riskScore === 'number' ? parsed.riskScore : 50,
        keyFindings: Array.isArray(parsed.keyFindings) ? parsed.keyFindings : [],
      };
    }
  } catch (error) {
    console.error('Document analysis JSON parse failed:', error);
  }

  // Fallback: basic analysis
  return {
    summary: 'Document analysis completed but structured extraction was limited.',
    documentType: 'OTHER',
    clauses: [],
    risks: [],
    riskScore: 50,
    keyFindings: ['Document was processed but detailed clause extraction requires retry.'],
  };
}

export async function extractClauses(text: string): Promise<ClauseExtraction[]> {
  const result = await analyzeDocument(text);
  return result.clauses;
}

export async function detectRisks(text: string): Promise<RiskDetection[]> {
  const result = await analyzeDocument(text);
  return result.risks;
}

export async function generateRAGResponse(query: string, relevantChunks: string[]): Promise<string> {
  const context = relevantChunks.join('\n\n---\n\n');

  const prompt = `You are an expert AI Paralegal Assistant. Answer the following question using ONLY the provided document context. If the context doesn't contain enough information, say so clearly.

CONTEXT FROM DOCUMENTS:
${context}

USER QUESTION: ${query}

Provide a detailed, accurate response citing specific parts of the documents. Format your response with clear structure and legal precision. Include relevant clause references where applicable.`;

  return generateGeminiResponse(prompt);
}
