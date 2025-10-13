'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Filter, 
  BookOpen, 
  FileText, 
  Scale, 
  ExternalLink,
  Star,
  Calendar,
  Download,
  Bookmark
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

const sourceTypeIcons = {
  case_law: Scale,
  statute: FileText,
  regulation: BookOpen,
  secondary_source: BookOpen
};

const sourceTypeLabels = {
  case_law: 'Case Law',
  statute: 'Statute',
  regulation: 'Regulation',
  secondary_source: 'Secondary Source'
};

const sourceTypeColors = {
  case_law: 'bg-blue-100 text-blue-800',
  statute: 'bg-green-100 text-green-800',
  regulation: 'bg-purple-100 text-purple-800',
  secondary_source: 'bg-orange-100 text-orange-800'
};

export default function Sources() {
  const { sources } = useAppStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'relevance' | 'date' | 'type'>('relevance');

  const filteredSources = sources
    .filter(source => 
      source.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      source.citation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      source.summary.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(source => filterType === 'all' || source.type === filterType)
    .sort((a, b) => {
      switch (sortBy) {
        case 'relevance':
          return b.relevance_score - a.relevance_score;
        case 'date':
          return new Date(b.citation).getTime() - new Date(a.citation).getTime();
        case 'type':
          return a.type.localeCompare(b.type);
        default:
          return 0;
      }
    });

  const getRelevanceColor = (score: number) => {
    if (score >= 0.9) return 'text-green-600';
    if (score >= 0.7) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getRelevanceLabel = (score: number) => {
    if (score >= 0.9) return 'Very High';
    if (score >= 0.7) return 'High';
    if (score >= 0.5) return 'Medium';
    return 'Low';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Legal Sources</h1>
          <p className="text-muted-foreground">
            Retrieved legal authorities and precedents
          </p>
        </div>
        <Badge variant="outline" className="text-sm">
          <BookOpen className="w-4 h-4 mr-2" />
          {sources.length} Sources Found
        </Badge>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search sources by title, citation, or content..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 border border-input rounded-xl bg-background text-sm"
              >
                <option value="all">All Types</option>
                <option value="case_law">Case Law</option>
                <option value="statute">Statute</option>
                <option value="regulation">Regulation</option>
                <option value="secondary_source">Secondary Source</option>
              </select>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-2 border border-input rounded-xl bg-background text-sm"
              >
                <option value="relevance">Sort by Relevance</option>
                <option value="date">Sort by Date</option>
                <option value="type">Sort by Type</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sources Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredSources.map((source, index) => {
          const Icon = sourceTypeIcons[source.type];
          return (
            <motion.div
              key={source.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-md transition-shadow h-full">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-2">
                      <Icon className="h-5 w-5 text-muted-foreground" />
                      <Badge 
                        variant="outline" 
                        className={`text-xs ${sourceTypeColors[source.type]}`}
                      >
                        {sourceTypeLabels[source.type]}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span className={`text-sm font-medium ${getRelevanceColor(source.relevance_score)}`}>
                        {getRelevanceLabel(source.relevance_score)}
                      </span>
                    </div>
                  </div>
                  <CardTitle className="text-lg leading-tight">
                    {source.title}
                  </CardTitle>
                  <CardDescription className="text-sm font-mono">
                    {source.citation}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                    {source.summary}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>2023</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Bookmark className="h-3 w-3" />
                        <span>{Math.round(source.relevance_score * 100)}% match</span>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Download className="h-3 w-3 mr-1" />
                        PDF
                      </Button>
                      {source.url && (
                        <Button variant="outline" size="sm">
                          <ExternalLink className="h-3 w-3 mr-1" />
                          View
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* No Results */}
      {filteredSources.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No sources found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search terms or filters to find relevant legal authorities.
          </p>
        </motion.div>
      )}

      {/* Summary Stats */}
      {filteredSources.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">
                    {filteredSources.length}
                  </div>
                  <div className="text-sm text-muted-foreground">Total Sources</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {filteredSources.filter(s => s.relevance_score >= 0.8).length}
                  </div>
                  <div className="text-sm text-muted-foreground">High Relevance</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {filteredSources.filter(s => s.type === 'case_law').length}
                  </div>
                  <div className="text-sm text-muted-foreground">Case Law</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    {filteredSources.filter(s => s.type === 'statute').length}
                  </div>
                  <div className="text-sm text-muted-foreground">Statutes</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
