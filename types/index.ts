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
