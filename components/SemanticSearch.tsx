'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Search,
  Loader2,
  FileText,
  Clock,
  Sparkles
} from 'lucide-react';
import { SearchResult } from '@/types';

export default function SemanticSearch() {
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [answer, setAnswer] = useState('');
  const [searchTime, setSearchTime] = useState<number | null>(null);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setSearching(true);
    setResults([]);
    setAnswer('');

    try {
      const res = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: query.trim(), topK: 5 }),
      });
      const data = await res.json();
      setResults(data.results || []);
      setAnswer(data.answer || '');
      setSearchTime(data.searchTime || null);
    } catch (err) {
      console.error('Search failed:', err);
    }
    setSearching(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Semantic Legal Search
        </h1>
        <p className="text-sm text-gray-400">Search across your documents using natural language</p>
      </div>

      {/* Search Bar */}
      <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50">
        <CardContent className="p-4">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Ask a question about your legal documents..."
                className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
            <Button onClick={handleSearch} disabled={searching || !query.trim()}>
              {searching ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              <span className="ml-2 hidden sm:inline">Search</span>
            </Button>
          </div>
          {searchTime !== null && (
            <div className="flex items-center gap-1 mt-2 text-xs text-gray-500">
              <Clock className="w-3 h-3" />
              Search completed in {searchTime.toFixed(2)}s
            </div>
          )}
        </CardContent>
      </Card>

      {/* AI Answer */}
      <AnimatePresence>
        {answer && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 border-blue-700/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-blue-400" />
                  AI-Generated Answer
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="prose prose-sm prose-invert max-w-none">
                  <pre className="whitespace-pre-wrap text-sm text-gray-300 font-sans leading-relaxed">{answer}</pre>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Results */}
      {results.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-gray-400">Relevant Document Sections ({results.length})</h3>
          {results.map((result, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-medium">{result.documentName}</span>
                      <Badge variant="outline" className="text-[10px]">{result.documentType}</Badge>
                    </div>
                    <Badge className={`text-[10px] ${
                      result.score > 0.7 ? 'bg-green-500/20 text-green-400' :
                      result.score > 0.4 ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-gray-500/20 text-gray-400'
                    }`}>
                      {(result.score * 100).toFixed(0)}% match
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-300 leading-relaxed">{result.chunkText.slice(0, 500)}...</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {!searching && results.length === 0 && !answer && (
        <div className="text-center py-16 text-gray-500">
          <Search className="w-12 h-12 mx-auto mb-4" />
          <p>Enter a query to search across your uploaded documents</p>
          <p className="text-xs mt-1">Uses RAG (Retrieval-Augmented Generation) for accurate, context-aware answers</p>
        </div>
      )}
    </div>
  );
}
