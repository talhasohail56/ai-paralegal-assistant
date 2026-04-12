'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  FileText,
  CheckCircle,
  AlertTriangle,
  Shield,
  Clock,
  TrendingUp,
  Activity,
  Loader2
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const RISK_COLORS: Record<string, string> = {
  CRITICAL: '#ef4444',
  HIGH: '#f97316',
  MEDIUM: '#eab308',
  LOW: '#22c55e',
};

interface DashboardData {
  metrics: {
    totalDocuments: number;
    analyzedDocuments: number;
    totalRisks: number;
    totalComplianceChecks: number;
    avgProcessingTime: number;
  };
  recentDocuments: { id: string; originalName: string; status: string; riskScore: number | null; documentType: string; createdAt: string }[];
  riskDistribution: { severity: string; count: number }[];
  recentRisks: { id: string; severity: string; category: string; description: string; document?: { originalName: string }; createdAt: string }[];
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/dashboard')
      .then(r => r.json())
      .then(d => setData(d))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-blue-400" />
      </div>
    );
  }

  const metrics = data?.metrics;

  const metricCards = [
    { title: 'Total Documents', value: metrics?.totalDocuments || 0, icon: FileText, description: 'Documents uploaded' },
    { title: 'Analyzed', value: metrics?.analyzedDocuments || 0, icon: CheckCircle, description: 'Successfully processed' },
    { title: 'Risks Identified', value: metrics?.totalRisks || 0, icon: AlertTriangle, description: 'Potential issues found' },
    { title: 'Compliance Checks', value: metrics?.totalComplianceChecks || 0, icon: Shield, description: 'Rules verified' },
    { title: 'Avg Processing', value: `${(metrics?.avgProcessingTime || 0).toFixed(1)}s`, icon: Clock, description: 'Analysis time' },
  ];

  const riskData = (data?.riskDistribution || []).map(r => ({
    name: r.severity,
    value: r.count,
    color: RISK_COLORS[r.severity] || '#6b7280'
  }));

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-sm sm:text-base text-gray-400">
            Overview of your legal document analysis
          </p>
        </div>
        <Badge variant="outline" className="text-xs sm:text-sm w-fit border-green-500/50 text-green-400">
          <Activity className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
          System Active
        </Badge>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        {metricCards.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <motion.div key={metric.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
              <Card className="hover:shadow-md transition-shadow bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50 backdrop-blur-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-xs font-medium">{metric.title}</CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metric.value}</div>
                  <p className="text-xs text-muted-foreground">{metric.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        {/* Risk Distribution */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-sm">Risk Distribution</CardTitle>
              <CardDescription className="text-xs">Breakdown by severity</CardDescription>
            </CardHeader>
            <CardContent>
              {riskData.length > 0 ? (
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={riskData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      dataKey="value"
                    >
                      {riskData.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-[250px] text-gray-500 text-sm">
                  No risk data yet. Upload and analyze documents to see risk distribution.
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Documents */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
          <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-sm">Recent Documents</CardTitle>
              <CardDescription className="text-xs">Latest uploaded documents</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {(data?.recentDocuments || []).map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-800/50">
                    <div className="flex items-center space-x-3 min-w-0">
                      <FileText className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">{doc.originalName}</p>
                        <p className="text-xs text-gray-500">{doc.documentType}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Badge variant="outline" className={`text-[10px] ${
                        doc.status === 'ANALYZED' ? 'text-green-400' :
                        doc.status === 'PROCESSING' ? 'text-blue-400' :
                        doc.status === 'FAILED' ? 'text-red-400' : 'text-gray-400'
                      }`}>{doc.status}</Badge>
                      {doc.riskScore !== null && (
                        <span className={`text-xs font-mono ${
                          doc.riskScore >= 70 ? 'text-red-400' :
                          doc.riskScore >= 40 ? 'text-yellow-400' : 'text-green-400'
                        }`}>{doc.riskScore}%</span>
                      )}
                    </div>
                  </div>
                ))}
                {(data?.recentDocuments || []).length === 0 && (
                  <p className="text-sm text-gray-500 text-center py-4">No documents uploaded yet</p>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Risks */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
        <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-sm">Recent Risks</CardTitle>
            <CardDescription className="text-xs">Latest identified risks across documents</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {(data?.recentRisks || []).map((risk) => (
                <div key={risk.id} className="flex items-center space-x-4">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                    risk.severity === 'CRITICAL' ? 'bg-red-500' :
                    risk.severity === 'HIGH' ? 'bg-orange-500' :
                    risk.severity === 'MEDIUM' ? 'bg-yellow-500' : 'bg-green-500'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">{risk.description}</p>
                    <p className="text-xs text-gray-500">{risk.document?.originalName || 'Unknown document'}</p>
                  </div>
                  <Badge variant="outline" className={`text-[10px] flex-shrink-0 ${
                    risk.severity === 'CRITICAL' ? 'text-red-400' :
                    risk.severity === 'HIGH' ? 'text-orange-400' :
                    risk.severity === 'MEDIUM' ? 'text-yellow-400' : 'text-green-400'
                  }`}>{risk.severity}</Badge>
                </div>
              ))}
              {(data?.recentRisks || []).length === 0 && (
                <p className="text-sm text-gray-500 text-center py-4">No risks identified yet</p>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
