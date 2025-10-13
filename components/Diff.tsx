'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  GitCompare, 
  Plus, 
  Minus, 
  Edit, 
  FileText,
  Download,
  Eye,
  EyeOff,
  Filter,
  Search,
  Copy,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

const changeTypeColors = {
  addition: 'bg-green-50 border-green-200 text-green-800',
  deletion: 'bg-red-50 border-red-200 text-red-800',
  modification: 'bg-blue-50 border-blue-200 text-blue-800'
};

const changeTypeIcons = {
  addition: Plus,
  deletion: Minus,
  modification: Edit
};

export default function Diff() {
  const { diffChanges } = useAppStore();
  const [filterType, setFilterType] = useState<string>('all');
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<'side-by-side' | 'unified'>('side-by-side');

  const filteredChanges = diffChanges.filter(change => 
    filterType === 'all' || change.type === filterType
  );

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const getChangeStats = () => {
    return {
      additions: diffChanges.filter(c => c.type === 'addition').length,
      deletions: diffChanges.filter(c => c.type === 'deletion').length,
      modifications: diffChanges.filter(c => c.type === 'modification').length,
      total: diffChanges.length
    };
  };

  const stats = getChangeStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Document Comparison</h1>
          <p className="text-muted-foreground">
            Redline comparison showing document changes
          </p>
        </div>
        <Badge variant="outline" className="text-sm">
          <GitCompare className="w-4 h-4 mr-2" />
          {diffChanges.length} Changes Found
        </Badge>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-green-200">
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Plus className="h-5 w-5 text-green-600" />
                <div>
                  <div className="text-2xl font-bold text-green-600">{stats.additions}</div>
                  <div className="text-sm text-muted-foreground">Additions</div>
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
          <Card className="border-red-200">
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Minus className="h-5 w-5 text-red-600" />
                <div>
                  <div className="text-2xl font-bold text-red-600">{stats.deletions}</div>
                  <div className="text-sm text-muted-foreground">Deletions</div>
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
          <Card className="border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Edit className="h-5 w-5 text-blue-600" />
                <div>
                  <div className="text-2xl font-bold text-blue-600">{stats.modifications}</div>
                  <div className="text-sm text-muted-foreground">Modifications</div>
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
          <Card className="border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <FileText className="h-5 w-5 text-gray-600" />
                <div>
                  <div className="text-2xl font-bold text-gray-600">{stats.total}</div>
                  <div className="text-sm text-muted-foreground">Total Changes</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Controls */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex gap-2">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 border border-input rounded-xl bg-background text-sm"
              >
                <option value="all">All Changes</option>
                <option value="addition">Additions</option>
                <option value="deletion">Deletions</option>
                <option value="modification">Modifications</option>
              </select>
              <select
                value={viewMode}
                onChange={(e) => setViewMode(e.target.value as any)}
                className="px-3 py-2 border border-input rounded-xl bg-background text-sm"
              >
                <option value="side-by-side">Side by Side</option>
                <option value="unified">Unified View</option>
              </select>
            </div>
            <div className="flex-1" />
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" size="sm">
                <Copy className="h-4 w-4 mr-2" />
                Copy All
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Changes List */}
      <div className="space-y-4">
        {filteredChanges.map((change, index) => {
          const ChangeIcon = changeTypeIcons[change.type];
          const isExpanded = expandedItems.has(change.id);
          
          return (
            <motion.div
              key={change.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={`${changeTypeColors[change.type]} hover:shadow-md transition-shadow`}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <ChangeIcon className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <CardTitle className="text-lg">
                          Line {change.line_number}
                        </CardTitle>
                        <CardDescription className="text-sm">
                          {change.description}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${changeTypeColors[change.type]}`}
                      >
                        {change.type.toUpperCase()}
                      </Badge>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleExpanded(change.id)}
                      >
                        {isExpanded ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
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
                      {viewMode === 'side-by-side' ? (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-medium text-sm text-muted-foreground mb-2 flex items-center">
                              <Minus className="h-4 w-4 mr-1 text-red-600" />
                              Original
                            </h4>
                            <div className="bg-red-50 border border-red-200 rounded-xl p-3">
                              <code className="text-sm text-red-800">
                                {change.original_text || '(empty)'}
                              </code>
                            </div>
                          </div>
                          <div>
                            <h4 className="font-medium text-sm text-muted-foreground mb-2 flex items-center">
                              <Plus className="h-4 w-4 mr-1 text-green-600" />
                              Modified
                            </h4>
                            <div className="bg-green-50 border border-green-200 rounded-xl p-3">
                              <code className="text-sm text-green-800">
                                {change.modified_text}
                              </code>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {change.original_text && (
                            <div>
                              <h4 className="font-medium text-sm text-muted-foreground mb-2 flex items-center">
                                <Minus className="h-4 w-4 mr-1 text-red-600" />
                                Removed
                              </h4>
                              <div className="bg-red-50 border border-red-200 rounded-xl p-3">
                                <code className="text-sm text-red-800">
                                  {change.original_text}
                                </code>
                              </div>
                            </div>
                          )}
                          <div>
                            <h4 className="font-medium text-sm text-muted-foreground mb-2 flex items-center">
                              <Plus className="h-4 w-4 mr-1 text-green-600" />
                              Added
                            </h4>
                            <div className="bg-green-50 border border-green-200 rounded-xl p-3">
                              <code className="text-sm text-green-800">
                                {change.modified_text}
                              </code>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between pt-4 border-t border-border mt-4">
                        <div className="text-xs text-muted-foreground">
                          Line {change.line_number} • {change.type}
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Copy className="h-3 w-3 mr-1" />
                            Copy
                          </Button>
                          <Button variant="outline" size="sm">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Accept
                          </Button>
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
      {filteredChanges.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <GitCompare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No changes found</h3>
          <p className="text-muted-foreground">
            Try adjusting your filters to see different types of document changes.
          </p>
        </motion.div>
      )}

      {/* Summary */}
      {filteredChanges.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">Comparison Summary</h3>
                  <p className="text-sm text-muted-foreground">
                    Document has been significantly modified with {stats.total} total changes
                  </p>
                </div>
                <div className="flex space-x-4 text-sm">
                  <div className="text-center">
                    <div className="font-bold text-green-600">{stats.additions}</div>
                    <div className="text-muted-foreground">Additions</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-red-600">{stats.deletions}</div>
                    <div className="text-muted-foreground">Deletions</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-blue-600">{stats.modifications}</div>
                    <div className="text-muted-foreground">Modifications</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
