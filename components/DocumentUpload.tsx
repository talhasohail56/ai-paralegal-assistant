'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Upload,
  FileText,
  Loader2,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Eye,
  Trash2,
  RefreshCw,
  Search,
  Shield
} from 'lucide-react';
import { DocumentRecord } from '@/types';

interface DocDetailData {
  originalName: string;
  summary: string | null;
  documentType: string;
  status: string;
  pageCount: number | null;
  processingTime: number | null;
  riskScore: number | null;
  clauses: { id: string; clauseType: string; text: string; confidence: number }[];
  risks: { id: string; severity: string; category: string; description: string; suggestion: string | null; confidence: number }[];
}

interface ComplianceData {
  overallScore: number;
  summary: string;
  ruleBasedResults: { ruleName: string; status: string; matchedLaw: string; details: string }[];
  aiResults: { ruleName: string; status: string; matchedLaw: string; details: string }[];
}

export default function DocumentUpload() {
  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null);
  const [docDetail, setDocDetail] = useState<DocDetailData | null>(null);
  const [analyzing, setAnalyzing] = useState<string | null>(null);
  const [complianceRunning, setComplianceRunning] = useState<string | null>(null);
  const [complianceResult, setComplianceResult] = useState<ComplianceData | null>(null);

  const fetchDocuments = useCallback(async () => {
    try {
      const res = await fetch('/api/documents');
      const data = await res.json();
      if (data.documents) setDocuments(data.documents);
    } catch (err) {
      console.error('Failed to fetch documents:', err);
    }
  }, []);

  useEffect(() => { fetchDocuments(); }, [fetchDocuments]);

  const handleUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);

    for (const file of Array.from(files)) {
      const formData = new FormData();
      formData.append('file', file);

      try {
        const res = await fetch('/api/documents/upload', {
          method: 'POST',
          body: formData,
        });
        const data = await res.json();
        if (data.success) {
          await fetchDocuments();
        }
      } catch (err) {
        console.error('Upload failed:', err);
      }
    }
    setUploading(false);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    handleUpload(e.dataTransfer.files);
  };

  const viewDocument = async (id: string) => {
    try {
      const res = await fetch(`/api/documents/${id}`);
      const data = await res.json();
      setDocDetail(data.document);
      setSelectedDoc(id);
      setComplianceResult(null);
    } catch (err) {
      console.error('Failed to fetch document:', err);
    }
  };

  const reAnalyze = async (id: string) => {
    setAnalyzing(id);
    try {
      await fetch(`/api/documents/${id}/analyze`, { method: 'POST' });
      await fetchDocuments();
      if (selectedDoc === id) await viewDocument(id);
    } catch (err) {
      console.error('Analysis failed:', err);
    }
    setAnalyzing(null);
  };

  const runCompliance = async (id: string) => {
    setComplianceRunning(id);
    try {
      const res = await fetch(`/api/documents/${id}/compliance`, { method: 'POST' });
      const data = await res.json();
      if (data.success) setComplianceResult(data.compliance);
    } catch (err) {
      console.error('Compliance check failed:', err);
    }
    setComplianceRunning(null);
  };

  const deleteDocument = async (id: string) => {
    try {
      await fetch(`/api/documents/${id}`, { method: 'DELETE' });
      if (selectedDoc === id) { setSelectedDoc(null); setDocDetail(null); }
      await fetchDocuments();
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  const statusIcon = (status: string) => {
    switch (status) {
      case 'ANALYZED': return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'PROCESSING': return <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />;
      case 'FAILED': return <XCircle className="w-4 h-4 text-red-400" />;
      default: return <FileText className="w-4 h-4 text-gray-400" />;
    }
  };

  const riskColor = (score: number | null) => {
    if (!score) return 'text-gray-400';
    if (score >= 70) return 'text-red-400';
    if (score >= 40) return 'text-yellow-400';
    return 'text-green-400';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Document Management
        </h1>
        <p className="text-sm text-gray-400">Upload, analyze, and manage legal documents</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload & Document List */}
        <div className="lg:col-span-1 space-y-4">
          {/* Upload Zone */}
          <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50">
            <CardContent className="p-4">
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer ${
                  dragActive ? 'border-blue-500 bg-blue-500/10' : 'border-gray-600 hover:border-gray-500'
                }`}
                onClick={() => document.getElementById('file-input')?.click()}
              >
                {uploading ? (
                  <Loader2 className="w-8 h-8 mx-auto mb-2 text-blue-400 animate-spin" />
                ) : (
                  <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                )}
                <p className="text-sm font-medium">{uploading ? 'Uploading...' : 'Drop files here or click to upload'}</p>
                <p className="text-xs text-gray-500 mt-1">PDF, DOCX up to 20MB</p>
                <input
                  id="file-input"
                  type="file"
                  accept=".pdf,.docx,.doc"
                  multiple
                  className="hidden"
                  onChange={(e) => handleUpload(e.target.files)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Document List */}
          <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center justify-between">
                Documents ({documents.length})
                <Button size="sm" variant="ghost" onClick={fetchDocuments}>
                  <RefreshCw className="w-3 h-3" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-2 max-h-[500px] overflow-y-auto">
              <AnimatePresence>
                {documents.map((doc) => (
                  <motion.div
                    key={doc.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`p-3 rounded-lg mb-2 cursor-pointer transition-colors ${
                      selectedDoc === doc.id ? 'bg-blue-500/20 border border-blue-500/50' : 'hover:bg-gray-800/50'
                    }`}
                    onClick={() => viewDocument(doc.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 min-w-0">
                        {statusIcon(doc.status)}
                        <span className="text-sm truncate">{doc.originalName}</span>
                      </div>
                      <div className="flex items-center space-x-1 flex-shrink-0">
                        {doc.riskScore !== null && (
                          <span className={`text-xs font-mono ${riskColor(doc.riskScore)}`}>
                            {doc.riskScore}%
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="outline" className="text-[10px]">{doc.documentType}</Badge>
                      <span className="text-[10px] text-gray-500">
                        {(doc.fileSize / 1024).toFixed(0)}KB
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {documents.length === 0 && (
                <p className="text-sm text-gray-500 text-center py-8">No documents yet. Upload one to get started.</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Document Detail */}
        <div className="lg:col-span-2">
          {selectedDoc && docDetail ? (
            <div className="space-y-4">
              {/* Document Header */}
              <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-lg font-bold truncate">{docDetail.originalName}</h2>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" onClick={() => reAnalyze(selectedDoc)} disabled={analyzing === selectedDoc}>
                        {analyzing === selectedDoc ? <Loader2 className="w-3 h-3 animate-spin mr-1" /> : <RefreshCw className="w-3 h-3 mr-1" />}
                        Re-Analyze
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => runCompliance(selectedDoc)} disabled={complianceRunning === selectedDoc}>
                        {complianceRunning === selectedDoc ? <Loader2 className="w-3 h-3 animate-spin mr-1" /> : <Shield className="w-3 h-3 mr-1" />}
                        Compliance Check
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => deleteDocument(selectedDoc)}>
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                  {docDetail.summary && (
                    <p className="text-sm text-gray-300">{docDetail.summary}</p>
                  )}
                  <div className="flex flex-wrap gap-2 mt-3">
                    <Badge variant="outline">{docDetail.documentType}</Badge>
                    <Badge variant="outline">{docDetail.status}</Badge>
                    {docDetail.pageCount && <Badge variant="outline">{docDetail.pageCount} pages</Badge>}
                    {docDetail.processingTime && <Badge variant="outline">{(docDetail.processingTime).toFixed(1)}s</Badge>}
                    {docDetail.riskScore !== null && (
                      <Badge variant="outline" className={riskColor(docDetail.riskScore)}>
                        Risk: {docDetail.riskScore}%
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Clauses */}
              {Array.isArray(docDetail.clauses) && (docDetail.clauses).length > 0 && (
                <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Extracted Clauses ({(docDetail.clauses).length})</CardTitle>
                  </CardHeader>
                  <CardContent className="p-3 max-h-[300px] overflow-y-auto">
                    {(docDetail.clauses).map((clause) => (
                      <div key={clause.id} className="p-2 mb-2 rounded bg-gray-800/50 border border-gray-700/30">
                        <div className="flex items-center justify-between mb-1">
                          <Badge variant="outline" className="text-[10px]">{clause.clauseType}</Badge>
                          <span className="text-[10px] text-gray-500">{((clause.confidence) * 100).toFixed(0)}% confidence</span>
                        </div>
                        <p className="text-xs text-gray-300">{clause.text.slice(0, 200)}...</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              {/* Risks */}
              {Array.isArray(docDetail.risks) && (docDetail.risks).length > 0 && (
                <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center">
                      <AlertTriangle className="w-4 h-4 mr-2 text-yellow-400" />
                      Risks ({(docDetail.risks).length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-3 max-h-[300px] overflow-y-auto">
                    {(docDetail.risks).map((risk) => (
                      <div key={risk.id} className="p-2 mb-2 rounded bg-gray-800/50 border border-gray-700/30">
                        <div className="flex items-center justify-between mb-1">
                          <Badge className={`text-[10px] ${
                            risk.severity === 'CRITICAL' ? 'bg-red-500/20 text-red-400' :
                            risk.severity === 'HIGH' ? 'bg-orange-500/20 text-orange-400' :
                            risk.severity === 'MEDIUM' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-green-500/20 text-green-400'
                          }`}>{risk.severity}</Badge>
                          <Badge variant="outline" className="text-[10px]">{risk.category}</Badge>
                        </div>
                        <p className="text-xs text-gray-300">{risk.description}</p>
                        {risk.suggestion && (
                          <p className="text-xs text-blue-400 mt-1">Suggestion: {risk.suggestion}</p>
                        )}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              {/* Compliance Results */}
              {complianceResult && (
                <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center">
                      <Shield className="w-4 h-4 mr-2 text-blue-400" />
                      Compliance Report - Score: {((complianceResult.overallScore as number) * 100).toFixed(0)}%
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-3 max-h-[300px] overflow-y-auto">
                    <p className="text-xs text-gray-300 mb-3">{complianceResult.summary}</p>
                    {[...(complianceResult.ruleBasedResults), ...(complianceResult.aiResults)].map((result, idx) => (
                      <div key={idx} className="p-2 mb-2 rounded bg-gray-800/50 border border-gray-700/30">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-medium">{result.ruleName}</span>
                          <Badge className={`text-[10px] ${
                            result.status === 'COMPLIANT' ? 'bg-green-500/20 text-green-400' :
                            result.status === 'PARTIAL' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>{result.status}</Badge>
                        </div>
                        <p className="text-[10px] text-gray-400">{result.matchedLaw}</p>
                        <p className="text-xs text-gray-300 mt-1">{result.details}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}
            </div>
          ) : (
            <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50 h-full flex items-center justify-center">
              <CardContent className="text-center py-16">
                <Eye className="w-12 h-12 mx-auto mb-4 text-gray-600" />
                <p className="text-gray-500">Select a document to view details</p>
                <p className="text-xs text-gray-600 mt-1">Upload a document and it will be automatically analyzed</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
