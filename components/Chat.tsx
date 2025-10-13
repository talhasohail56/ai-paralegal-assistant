'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  generateGeminiResponse, 
  generateCorporateLawResponse,
  generateLitigationResponse,
  generateIntellectualPropertyResponse,
  generateEmploymentLawResponse,
  generateContextualLegalResponse,
  generateJurisdictionSpecificResponse
} from '@/lib/gemini';
import { 
  Send, 
  Bot, 
  User, 
  Loader2, 
  FileText, 
  AlertTriangle,
  BookOpen,
  GitCompare,
  Sparkles
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

export default function Chat() {
  const { messages, addMessage } = useAppStore();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedSpecialty, setSelectedSpecialty] = useState('general');
  const [jurisdiction, setJurisdiction] = useState('US');
  const [context, setContext] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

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
      // Call specialized Gemini AI API based on selected specialty
      let aiResponse: string;
      
      switch (selectedSpecialty) {
        case 'corporate':
          aiResponse = await generateCorporateLawResponse(userInput);
          break;
        case 'litigation':
          aiResponse = await generateLitigationResponse(userInput);
          break;
        case 'ip':
          aiResponse = await generateIntellectualPropertyResponse(userInput);
          break;
        case 'employment':
          aiResponse = await generateEmploymentLawResponse(userInput);
          break;
        case 'jurisdiction':
          aiResponse = await generateJurisdictionSpecificResponse(userInput, jurisdiction);
          break;
        case 'contextual':
          aiResponse = await generateContextualLegalResponse(userInput, context);
          break;
        default:
          aiResponse = await generateGeminiResponse(userInput);
      }
      
      const assistantMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant' as const,
        content: aiResponse,
        timestamp: new Date()
      };
      addMessage(assistantMessage);
    } catch (error) {
      console.error('AI Response Error:', error);
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant' as const,
        content: 'I apologize, but I encountered an error while processing your request. Please try again.',
        timestamp: new Date()
      };
      addMessage(errorMessage);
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
    { label: 'Analyze Contract', icon: FileText, prompt: 'Please analyze this contract for potential risks and issues.' },
    { label: 'Find Precedents', icon: BookOpen, prompt: 'Find relevant legal precedents for this matter.' },
    { label: 'Risk Assessment', icon: AlertTriangle, prompt: 'Conduct a comprehensive risk assessment.' },
    { label: 'Compare Documents', icon: GitCompare, prompt: 'Compare these documents and highlight differences.' }
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            AI Paralegal Chat
          </h1>
          <p className="text-sm sm:text-base text-gray-400">
            Ask questions and get intelligent legal analysis
          </p>
        </div>
        <Badge variant="outline" className="text-xs sm:text-sm w-fit border-blue-500/50 text-blue-400">
          <Bot className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
          AI Assistant Active
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
        {/* Chat Messages */}
        <div className="lg:col-span-3">
          <Card className="h-[500px] sm:h-[600px] flex flex-col bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50 backdrop-blur-sm">
            <CardContent className="flex-1 overflow-hidden p-0">
              <div className="h-full flex flex-col">
                {/* Messages */}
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
                        <div className={`flex items-start space-x-2 max-w-[80%] ${
                          message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                        }`}>
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            message.role === 'user' 
                              ? 'bg-primary text-primary-foreground' 
                              : 'bg-muted text-muted-foreground'
                          }`}>
                            {message.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                          </div>
                          <div className={`rounded-2xl px-4 py-2 ${
                            message.role === 'user'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted text-foreground'
                          }`}>
                            <p className="text-sm">{message.content}</p>
                            <p className="text-xs opacity-70 mt-1">
                              {message.timestamp.toLocaleTimeString()}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {/* Typing Indicator */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-start"
                    >
                      <div className="flex items-start space-x-2">
                        <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center">
                          <Bot className="w-4 h-4" />
                        </div>
                        <div className="bg-muted text-foreground rounded-2xl px-4 py-2">
                          <div className="flex items-center space-x-1">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span className="text-sm">AI is thinking...</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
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

        {/* Training Controls Sidebar */}
        <div className="space-y-3 sm:space-y-4">
          {/* AI Training Controls */}
          <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50 backdrop-blur-sm">
            <CardContent className="p-3 sm:p-4">
              <h3 className="font-semibold mb-3 flex items-center text-sm sm:text-base">
                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                AI Training
              </h3>
              
              {/* Specialty Selection */}
              <div className="space-y-3">
                <div>
                  <label className="text-xs sm:text-sm font-medium mb-2 block">Legal Specialty</label>
                  <select 
                    value={selectedSpecialty} 
                    onChange={(e) => setSelectedSpecialty(e.target.value)}
                    className="w-full p-2 border border-border rounded-lg text-xs sm:text-sm"
                  >
                    <option value="general">General Legal</option>
                    <option value="corporate">Corporate Law</option>
                    <option value="litigation">Litigation</option>
                    <option value="ip">Intellectual Property</option>
                    <option value="employment">Employment Law</option>
                    <option value="jurisdiction">Jurisdiction Specific</option>
                    <option value="contextual">Contextual Analysis</option>
                  </select>
                </div>

                {/* Jurisdiction Selection */}
                {selectedSpecialty === 'jurisdiction' && (
                  <div>
                    <label className="text-xs sm:text-sm font-medium mb-2 block">Jurisdiction</label>
                    <select 
                      value={jurisdiction} 
                      onChange={(e) => setJurisdiction(e.target.value)}
                      className="w-full p-2 border border-border rounded-lg text-xs sm:text-sm"
                    >
                      <option value="US">United States</option>
                      <option value="UK">United Kingdom</option>
                      <option value="CA">Canada</option>
                      <option value="AU">Australia</option>
                      <option value="EU">European Union</option>
                    </select>
                  </div>
                )}

                {/* Context Input */}
                {selectedSpecialty === 'contextual' && (
                  <div>
                    <label className="text-xs sm:text-sm font-medium mb-2 block">Context</label>
                    <textarea 
                      value={context} 
                      onChange={(e) => setContext(e.target.value)}
                      placeholder="Provide context about the case, client, or situation..."
                      className="w-full p-2 border border-border rounded-lg text-xs sm:text-sm h-16 sm:h-20 resize-none"
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50 backdrop-blur-sm">
            <CardContent className="p-3 sm:p-4">
              <h3 className="font-semibold mb-3 text-sm sm:text-base">Quick Actions</h3>
              <div className="space-y-2">
                {quickActions.map((action, index) => {
                  const Icon = action.icon;
                  return (
                    <Button
                      key={index}
                      variant="outline"
                      className="w-full justify-start text-left h-auto p-2 sm:p-3"
                      onClick={() => setInput(action.prompt)}
                    >
                      <Icon className="w-3 h-3 sm:w-4 sm:h-4 mr-2 flex-shrink-0" />
                      <span className="text-xs sm:text-sm">{action.label}</span>
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50 backdrop-blur-sm">
            <CardContent className="p-3 sm:p-4">
              <h3 className="font-semibold mb-3 text-sm sm:text-base">Recent Analysis</h3>
              <div className="space-y-2 text-xs sm:text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Contract Review</span>
                  <Badge variant="outline" className="text-xs">7 risks</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Legal Research</span>
                  <Badge variant="outline" className="text-xs">12 sources</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Risk Assessment</span>
                  <Badge variant="outline" className="text-xs">3 high</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
