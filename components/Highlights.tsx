'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  AlertTriangle, 
  FileText, 
  Shield, 
  Filter,
  Search,
  Eye,
  EyeOff,
  ExternalLink,
  Copy,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

const severityColors = {
  critical: 'bg-red-100 text-red-800 border-red-200',
  high: 'bg-orange-100 text-orange-800 border-orange-200',
  medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  low: 'bg-green-100 text-green-800 border-green-200'
};

const severityIcons = {
  critical: XCircle,
  high: AlertTriangle,
  medium: AlertCircle,
  low: CheckCircle
};

const typeColors = {
  risk: 'bg-red-50 border-red-200',
  clause: 'bg-blue-50 border-blue-200',
  issue: 'bg-purple-50 border-purple-200'
};

export default function Highlights() {
  const { highlights } = useAppStore();
  const [filterSeverity, setFilterSeverity] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const filteredHighlights = highlights.filter(highlight => {
    const severityMatch = filterSeverity === 'all' || highlight.severity === filterSeverity;
    const typeMatch = filterType === 'all' || highlight.type === filterType;
    return severityMatch && typeMatch;
  });

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const getSeverityStats = () => {
    const stats = {
      critical: highlights.filter(h => h.severity === 'critical').length,
      high: highlights.filter(h => h.severity === 'high').length,
      medium: highlights.filter(h => h.severity === 'medium').length,
      low: highlights.filter(h => h.severity === 'low').length
    };
    return stats;
  };

  const stats = getSeverityStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Risk & Issue Highlights</h1>
          <p className="text-muted-foreground">
            AI-detected risks, clauses, and legal issues
          </p>
        </div>
        <Badge variant="outline" className="text-sm">
          <AlertTriangle className="w-4 h-4 mr-2" />
          {highlights.length} Issues Found
        </Badge>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-red-200">
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <XCircle className="h-5 w-5 text-red-600" />
                <div>
                  <div className="text-2xl font-bold text-red-600">{stats.critical}</div>
                  <div className="text-sm text-muted-foreground">Critical</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-orange-200">
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-orange-600" />
                <div>
                  <div className="text-2xl font-bold text-orange-600">{stats.high}</div>
                  <div className="text-sm text-muted-foreground">High</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-yellow-200">
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                <div>
                  <div className="text-2xl font-bold text-yellow-600">{stats.medium}</div>
                  <div className="text-sm text-muted-foreground">Medium</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="border-green-200">
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <div className="text-2xl font-bold text-green-600">{stats.low}</div>
                  <div className="text-sm text-muted-foreground">Low</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex gap-2">
              <select
                value={filterSeverity}
                onChange={(e) => setFilterSeverity(e.target.value)}
                className="px-3 py-2 border border-input rounded-xl bg-background text-sm"
              >
                <option value="all">All Severities</option>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 border border-input rounded-xl bg-background text-sm"
              >
                <option value="all">All Types</option>
                <option value="risk">Risks</option>
                <option value="clause">Clauses</option>
                <option value="issue">Issues</option>
              </select>
            </div>
            <div className="flex-1" />
            <div className="text-sm text-muted-foreground">
              Showing {filteredHighlights.length} of {highlights.length} highlights
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Highlights List */}
      <div className="space-y-4">
        {filteredHighlights.map((highlight, index) => {
          const SeverityIcon = severityIcons[highlight.severity];
          const isExpanded = expandedItems.has(highlight.id);
          
          return (
            <motion.div
              key={highlight.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={`${typeColors[highlight.type]} hover:shadow-md transition-shadow`}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <SeverityIcon className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <CardTitle className="text-lg">
                          {highlight.text}
                        </CardTitle>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${severityColors[highlight.severity]}`}
                          >
                            {highlight.severity.toUpperCase()}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {highlight.type.toUpperCase()}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleExpanded(highlight.id)}
                    >
                      {isExpanded ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </CardHeader>
                
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <CardContent className="pt-0">
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium text-sm text-muted-foreground mb-2">Context</h4>
                          <p className="text-sm bg-muted/50 p-3 rounded-xl">
                            {highlight.context}
                          </p>
                        </div>
                        
                        {highlight.suggestion && (
                          <div>
                            <h4 className="font-medium text-sm text-muted-foreground mb-2">AI Suggestion</h4>
                            <p className="text-sm bg-blue-50 p-3 rounded-xl border border-blue-200">
                              {highlight.suggestion}
                            </p>
                          </div>
                        )}
                        
                        <div className="flex items-center justify-between pt-2 border-t border-border">
                          <div className="text-xs text-muted-foreground">
                            Position: {highlight.position.start} - {highlight.position.end}
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                              <Copy className="h-3 w-3 mr-1" />
                              Copy
                            </Button>
                            <Button variant="outline" size="sm">
                              <ExternalLink className="h-3 w-3 mr-1" />
                              View in Document
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </motion.div>
                )}
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* No Results */}
      {filteredHighlights.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No highlights found</h3>
          <p className="text-muted-foreground">
            Try adjusting your filters to see different types of risks and issues.
          </p>
        </motion.div>
      )}
    </div>
  );
}
