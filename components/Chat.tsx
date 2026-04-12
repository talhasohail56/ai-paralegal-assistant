'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Send,
  Bot,
  User,
  Loader2,
  FileText,
  AlertTriangle,
  BookOpen,
  GitCompare,
  Sparkles,
  History,
  Plus,
  Trash2
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { ChatSessionRecord } from '@/types';

export default function Chat() {
  const { messages, addMessage, clearMessages, chatSessionId, setChatSessionId } = useAppStore();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [sessions, setSessions] = useState<ChatSessionRecord[]>([]);
  const [useRAG, setUseRAG] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => { scrollToBottom(); }, [messages]);

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const res = await fetch('/api/chat/sessions');
      const data = await res.json();
      if (data.sessions) setSessions(data.sessions);
    } catch (err) {
      console.error('Failed to fetch sessions:', err);
    }
  };

  const loadSession = async (sessionId: string) => {
    try {
      const res = await fetch(`/api/chat/sessions/${sessionId}`);
      const data = await res.json();
      if (data.session) {
        clearMessages();
        setChatSessionId(sessionId);
        for (const msg of data.session.messages) {
          addMessage({
            id: msg.id,
            role: msg.role as 'user' | 'assistant',
            content: msg.content,
            timestamp: new Date(msg.createdAt),
          });
        }
      }
    } catch (err) {
      console.error('Failed to load session:', err);
    }
  };

  const newSession = () => {
    clearMessages();
    setChatSessionId(null);
  };

  const deleteSession = async (sessionId: string) => {
    try {
      await fetch(`/api/chat/sessions/${sessionId}`, { method: 'DELETE' });
      if (chatSessionId === sessionId) newSession();
      await fetchSessions();
    } catch (err) {
      console.error('Failed to delete session:', err);
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      role: 'user' as const,
      content: input.trim(),
      timestamp: new Date()
    };

    addMessage(userMessage);
    const userInput = input.trim();
    setInput('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userInput,
          sessionId: chatSessionId,
          useRAG,
        }),
      });

      const data = await res.json();

      if (data.success) {
        if (data.sessionId && !chatSessionId) {
          setChatSessionId(data.sessionId);
          await fetchSessions();
        }

        const assistantMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant' as const,
          content: data.response,
          timestamp: new Date()
        };
        addMessage(assistantMessage);
      } else {
        throw new Error(data.error || 'Chat failed');
      }
    } catch (error) {
      console.error('Chat Error:', error);
      addMessage({
        id: (Date.now() + 1).toString(),
        role: 'assistant' as const,
        content: 'I apologize, but I encountered an error processing your request. Please try again.',
        timestamp: new Date()
      });
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickActions = [
    { label: 'Analyze Contract', icon: FileText, prompt: 'Please analyze the key risks and important clauses in my most recently uploaded contract.' },
    { label: 'Find Precedents', icon: BookOpen, prompt: 'What legal precedents are relevant to the clauses in my uploaded documents?' },
    { label: 'Risk Assessment', icon: AlertTriangle, prompt: 'Conduct a comprehensive risk assessment of all documents I have uploaded.' },
    { label: 'Compare Documents', icon: GitCompare, prompt: 'Compare the key differences between my uploaded documents.' }
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            AI Paralegal Chat
          </h1>
          <p className="text-sm sm:text-base text-gray-400">
            Context-aware legal analysis powered by RAG
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge
            variant="outline"
            className={`text-xs cursor-pointer ${useRAG ? 'border-green-500/50 text-green-400' : 'border-gray-500/50 text-gray-400'}`}
            onClick={() => setUseRAG(!useRAG)}
          >
            <Sparkles className="w-3 h-3 mr-1" />
            RAG {useRAG ? 'ON' : 'OFF'}
          </Badge>
          <Badge variant="outline" className="text-xs border-blue-500/50 text-blue-400">
            <Bot className="w-3 h-3 mr-1" />
            AI Active
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
        {/* Chat Messages */}
        <div className="lg:col-span-3">
          <Card className="h-[500px] sm:h-[600px] flex flex-col bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50 backdrop-blur-sm">
            <CardContent className="flex-1 overflow-hidden p-0">
              <div className="h-full flex flex-col">
                <div className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6 space-y-3 sm:space-y-4">
                  <AnimatePresence>
                    {messages.map((message) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`flex items-start space-x-2 max-w-[85%] ${
                          message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                        }`}>
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
                            message.role === 'user'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted text-muted-foreground'
                          }`}>
                            {message.role === 'user' ? <User className="w-3 h-3" /> : <Bot className="w-3 h-3" />}
                          </div>
                          <div className={`rounded-2xl px-4 py-2 ${
                            message.role === 'user'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted text-foreground'
                          }`}>
                            <pre className="text-sm whitespace-pre-wrap font-sans">{message.content}</pre>
                            <p className="text-xs opacity-70 mt-1">
                              {message.timestamp.toLocaleTimeString()}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {isTyping && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-start">
                      <div className="flex items-start space-x-2">
                        <div className="w-7 h-7 rounded-full bg-muted text-muted-foreground flex items-center justify-center">
                          <Bot className="w-3 h-3" />
                        </div>
                        <div className="bg-muted text-foreground rounded-2xl px-4 py-2">
                          <div className="flex items-center space-x-1">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span className="text-sm">Analyzing...</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {messages.length === 0 && !isTyping && (
                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                      <Bot className="w-12 h-12 mb-3" />
                      <p className="text-sm font-medium">Start a conversation</p>
                      <p className="text-xs mt-1">Ask legal questions or get analysis of your uploaded documents</p>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                <div className="border-t border-border p-3 sm:p-4">
                  <div className="flex space-x-2">
                    <Textarea
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Ask your legal question..."
                      className="min-h-[60px] resize-none"
                    />
                    <Button
                      onClick={handleSend}
                      disabled={!input.trim() || isTyping}
                      size="icon"
                      className="self-end"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-3 sm:space-y-4">
          {/* Quick Actions */}
          <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50 backdrop-blur-sm">
            <CardContent className="p-3 sm:p-4">
              <h3 className="font-semibold mb-3 text-sm">Quick Actions</h3>
              <div className="space-y-2">
                {quickActions.map((action, index) => {
                  const Icon = action.icon;
                  return (
                    <Button
                      key={index}
                      variant="outline"
                      className="w-full justify-start text-left h-auto p-2"
                      onClick={() => setInput(action.prompt)}
                    >
                      <Icon className="w-3 h-3 mr-2 flex-shrink-0" />
                      <span className="text-xs">{action.label}</span>
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Chat Sessions */}
          <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50 backdrop-blur-sm">
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-sm flex items-center">
                  <History className="w-3 h-3 mr-2" /> Chat History
                </h3>
                <Button size="sm" variant="ghost" onClick={newSession}>
                  <Plus className="w-3 h-3" />
                </Button>
              </div>
              <div className="space-y-1 max-h-[250px] overflow-y-auto">
                {sessions.map((session) => (
                  <div
                    key={session.id}
                    className={`flex items-center justify-between p-2 rounded text-xs cursor-pointer transition-colors ${
                      chatSessionId === session.id ? 'bg-blue-500/20' : 'hover:bg-gray-800/50'
                    }`}
                    onClick={() => loadSession(session.id)}
                  >
                    <span className="truncate flex-1">{session.title}</span>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <span className="text-[10px] text-gray-500">{session._count?.messages || 0}</span>
                      <Button size="sm" variant="ghost" className="h-5 w-5 p-0" onClick={(e) => { e.stopPropagation(); deleteSession(session.id); }}>
                        <Trash2 className="w-2.5 h-2.5" />
                      </Button>
                    </div>
                  </div>
                ))}
                {sessions.length === 0 && <p className="text-[10px] text-gray-500 text-center py-2">No chat history</p>}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
