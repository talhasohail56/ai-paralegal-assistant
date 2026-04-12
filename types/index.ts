export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface Source {
  id: string;
  title: string;
  type: 'case_law' | 'statute' | 'regulation' | 'secondary_source';
  citation: string;
  relevance_score: number;
  summary: string;
  url?: string;
}

export interface Highlight {
  id: string;
  type: 'risk' | 'clause' | 'issue';
  severity: 'low' | 'medium' | 'high' | 'critical';
  text: string;
  context: string;
  suggestion?: string;
  position: {
    start: number;
    end: number;
  };
}

export interface DiffChange {
  id: string;
  type: 'addition' | 'deletion' | 'modification';
  original_text: string;
  modified_text: string;
  line_number: number;
  description: string;
}

export interface DashboardMetrics {
  total_documents: number;
  documents_analyzed: number;
  risks_identified: number;
  sources_found: number;
  analysis_time: number;
  confidence_score: number;
}

export interface NavigationItem {
  id: string;
  label: string;
  icon: string;
  href: string;
  badge?: number;
}

// New types for the full system

export interface UserProfile {
  id: string;
  email: string;
  name: string | null;
  role: 'USER' | 'LAWYER' | 'ADMIN';
}

export interface DocumentRecord {
  id: string;
  originalName: string;
  mimeType: string;
  fileSize: number;
  documentType: string;
  status: 'UPLOADED' | 'PROCESSING' | 'ANALYZED' | 'FAILED';
  summary: string | null;
  riskScore: number | null;
  pageCount: number | null;
  processingTime: number | null;
  createdAt: string;
  updatedAt: string;
  user?: { id: string; name: string | null; email: string };
  _count?: { clauses: number; risks: number; complianceChecks: number };
}

export interface DocumentDetail extends DocumentRecord {
  extractedText: string | null;
  analysisResult: DocumentAnalysis | null;
  clauses: ClauseRecord[];
  risks: RiskRecord[];
  complianceChecks: ComplianceCheckRecord[];
}

export interface DocumentAnalysis {
  summary: string;
  documentType: string;
  clauses: { clauseType: string; text: string; confidence: number }[];
  risks: { severity: string; category: string; description: string; clause: string; suggestion: string; confidence: number }[];
  riskScore: number;
  keyFindings: string[];
}

export interface ClauseRecord {
  id: string;
  clauseType: string;
  text: string;
  startPos: number;
  endPos: number;
  confidence: number;
  createdAt: string;
}

export interface RiskRecord {
  id: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  category: string;
  description: string;
  clause: string | null;
  suggestion: string | null;
  confidence: number;
  createdAt: string;
  document?: { originalName: string };
}

export interface ComplianceCheckRecord {
  id: string;
  status: 'COMPLIANT' | 'NON_COMPLIANT' | 'PARTIAL' | 'PENDING';
  matchedLaw: string | null;
  details: string | null;
  confidenceScore: number | null;
  aiAnalysis: string | null;
  rule?: { name: string; category: string } | null;
  createdAt: string;
}

export interface ChatSessionRecord {
  id: string;
  title: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  _count?: { messages: number };
}

export interface DraftRecord {
  id: string;
  title: string;
  templateType: string;
  content?: string;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface SearchResult {
  chunkText: string;
  documentId: string;
  score: number;
  chunkIndex: number;
  documentName: string;
  documentType: string;
}

export interface AuditLogRecord {
  id: string;
  action: string;
  resource: string;
  resourceId: string | null;
  details: Record<string, unknown> | null;
  createdAt: string;
  user?: { name: string | null; email: string } | null;
}
