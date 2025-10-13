'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Brain,
  ArrowRight,
  Sparkles,
  ChevronRight,
  FileText,
  Shield,
  Zap,
  Users,
  CheckCircle,
  Star,
  Mail,
  Phone,
  MapPin,
  Twitter,
  Linkedin,
  Menu,
  X,
  TrendingUp,
  Clock,
  Award,
  Target,
  Globe,
  Database,
  Cpu,
  Network,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Home() {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const services = [
    {
      title: "Document Analysis",
      description: "AI-powered contract review and legal document analysis with risk assessment",
      icon: FileText,
      features: ["Contract Review", "Risk Assessment", "Compliance Check"]
    },
    {
      title: "Legal Research",
      description: "Comprehensive legal research with precedent analysis and case law insights",
      icon: Brain,
      features: ["Case Law Search", "Precedent Analysis", "Legal Insights"]
    },
    {
      title: "Risk Management",
      description: "Advanced risk assessment and mitigation strategies for legal matters",
      icon: Shield,
      features: ["Risk Scoring", "Mitigation Plans", "Compliance Monitoring"]
    },
    {
      title: "AI Chat Assistant",
      description: "Intelligent legal assistant for instant answers and guidance",
      icon: Zap,
      features: ["24/7 Support", "Instant Answers", "Legal Guidance"]
    },
    {
      title: "Team Collaboration",
      description: "Collaborative workspace for legal teams with document sharing",
      icon: Users,
      features: ["Team Workspace", "Document Sharing", "Real-time Collaboration"]
    },
    {
      title: "Compliance Tracking",
      description: "Automated compliance monitoring and regulatory updates",
      icon: CheckCircle,
      features: ["Regulatory Updates", "Compliance Alerts", "Audit Trails"]
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Senior Partner",
      company: "Johnson & Associates",
      content: "AI Paralegal has revolutionized our practice. The document analysis is incredibly accurate and saves us hours of work.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Legal Director",
      company: "TechCorp Legal",
      content: "The AI chat assistant provides instant, reliable legal guidance. It's like having a senior associate available 24/7.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Managing Partner",
      company: "Rodriguez Law Firm",
      content: "The risk assessment tools have helped us identify potential issues before they become problems. Game-changing technology.",
      rating: 5
    }
  ];

  const faqs = [
    {
      question: "What types of legal documents can AI Paralegal analyze?",
      answer: "AI Paralegal can analyze contracts, agreements, legal briefs, compliance documents, and various other legal texts. Our AI is trained on a vast database of legal documents and can handle most standard legal document types."
    },
    {
      question: "How accurate is the AI analysis?",
      answer: "Our AI achieves 95%+ accuracy in document analysis and risk assessment. However, all AI-generated insights should be reviewed by qualified legal professionals before making important decisions."
    },
    {
      question: "Is my data secure and confidential?",
      answer: "Yes, we use enterprise-grade security with end-to-end encryption. All data is stored securely and we comply with legal industry standards for data protection and confidentiality."
    },
    {
      question: "Can I integrate AI Paralegal with my existing legal software?",
      answer: "Yes, AI Paralegal offers API integrations with popular legal software platforms. Contact our team to discuss specific integration requirements for your practice."
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                AI Paralegal
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-gray-300 hover:text-white transition-colors">Services</a>
              <a href="#testimonials" className="text-gray-300 hover:text-white transition-colors">Testimonials</a>
              <a href="#faq" className="text-gray-300 hover:text-white transition-colors">FAQs</a>
              <a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contact</a>
            </div>

            <div className="flex items-center space-x-4">
              <Button
                onClick={() => router.push('/login')}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300"
              >
                Get Started
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-white"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-gray-800">
            <div className="px-4 py-4 space-y-4">
              <a href="#services" className="block text-gray-300 hover:text-white transition-colors">Services</a>
              <a href="#testimonials" className="block text-gray-300 hover:text-white transition-colors">Testimonials</a>
              <a href="#faq" className="block text-gray-300 hover:text-white transition-colors">FAQs</a>
              <a href="#contact" className="block text-gray-300 hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Side - Text Content */}
            <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-full px-4 py-2">
                <Sparkles className="w-4 h-4 text-blue-400" />
                <span className="text-blue-300 text-sm font-medium">Powered by Advanced AI</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  AI Paralegal
                </span>
                <br />
                <span className="text-white">Solutions</span>
              </h1>
              
              <p className="text-lg lg:text-xl text-gray-300 leading-relaxed max-w-2xl">
                Transform your legal practice with AI-powered document analysis, risk assessment, and intelligent research capabilities that deliver unprecedented accuracy and speed.
              </p>

              <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-6">
                <Button
                  onClick={() => router.push('/login')}
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl"
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="border-2 border-gray-600 text-white hover:bg-gray-800 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300"
                >
                  Learn More
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-2xl lg:text-3xl font-bold text-white">95%</div>
                  <div className="text-sm text-gray-400">Accuracy</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl lg:text-3xl font-bold text-white">10x</div>
                  <div className="text-sm text-gray-400">Faster</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl lg:text-3xl font-bold text-white">24/7</div>
                  <div className="text-sm text-gray-400">Available</div>
                </div>
              </div>
            </div>

            {/* Right Side - Animated Globe */}
            <div className={`relative flex items-center justify-center transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="relative w-80 h-80 sm:w-96 sm:h-96 lg:w-[500px] lg:h-[500px] xl:w-[600px] xl:h-[600px]">
                {/* Outer glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-cyan-500/30 rounded-full blur-3xl animate-pulse"></div>
                
                {/* Main wireframe sphere */}
                <div className="relative w-full h-full">
                  {/* Horizontal rings */}
                  <div className="absolute inset-0 rounded-full border border-blue-400/40 animate-spin" style={{ animationDuration: '20s' }}>
                    <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent"></div>
                    <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent"></div>
                    <div className="absolute top-3/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
                  </div>
                  
                  {/* Vertical rings */}
                  <div className="absolute inset-0 rounded-full border border-purple-400/40 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}>
                    <div className="absolute left-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-purple-400 to-transparent"></div>
                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-blue-400 to-transparent"></div>
                    <div className="absolute left-3/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-cyan-400 to-transparent"></div>
                  </div>
                  
                  {/* Diagonal rings */}
                  <div className="absolute inset-0 rounded-full border border-cyan-400/40 animate-spin" style={{ animationDuration: '25s' }}>
                    <div className="absolute inset-0 rounded-full border border-cyan-400/20 transform rotate-45"></div>
                    <div className="absolute inset-0 rounded-full border border-blue-400/20 transform -rotate-45"></div>
                  </div>
                  
                  {/* Central core with pulsing effect */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full animate-pulse shadow-lg shadow-blue-400/50"></div>
                  
                  {/* Floating data points */}
                  <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-ping" style={{ animationDelay: '0s' }}></div>
                  <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-purple-400 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                  <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-cyan-400 rounded-full animate-ping" style={{ animationDelay: '2s' }}></div>
                  <div className="absolute bottom-1/4 right-1/4 w-2 h-2 bg-blue-400 rounded-full animate-ping" style={{ animationDelay: '3s' }}></div>
                  <div className="absolute top-1/2 left-1/6 w-2 h-2 bg-purple-400 rounded-full animate-ping" style={{ animationDelay: '4s' }}></div>
                  <div className="absolute top-1/2 right-1/6 w-2 h-2 bg-cyan-400 rounded-full animate-ping" style={{ animationDelay: '5s' }}></div>
                  
                  {/* Connection lines */}
                  <div className="absolute top-1/4 left-1/4 w-16 h-px bg-gradient-to-r from-blue-400/60 to-transparent transform rotate-45 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                  <div className="absolute top-1/3 right-1/3 w-12 h-px bg-gradient-to-r from-transparent to-purple-400/60 transform -rotate-45 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
                  <div className="absolute bottom-1/3 left-1/3 w-14 h-px bg-gradient-to-r from-cyan-400/60 to-transparent transform rotate-12 animate-pulse" style={{ animationDelay: '2.5s' }}></div>
                </div>
                
                {/* Orbiting elements */}
                <div className="absolute inset-0 animate-spin" style={{ animationDuration: '30s' }}>
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 w-3 h-3 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full shadow-lg"></div>
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2 w-3 h-3 bg-gradient-to-br from-purple-400 to-cyan-400 rounded-full shadow-lg"></div>
                  <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-2 w-3 h-3 bg-gradient-to-br from-cyan-400 to-blue-400 rounded-full shadow-lg"></div>
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-2 w-3 h-3 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full shadow-lg"></div>
                </div>
                
                {/* Counter-rotating elements */}
                <div className="absolute inset-0 animate-spin" style={{ animationDuration: '20s', animationDirection: 'reverse' }}>
                  <div className="absolute top-1/4 left-0 transform -translate-x-3 w-2 h-2 bg-blue-400 rounded-full"></div>
                  <div className="absolute top-3/4 right-0 transform translate-x-3 w-2 h-2 bg-purple-400 rounded-full"></div>
                  <div className="absolute left-1/4 bottom-0 transform translate-y-3 w-2 h-2 bg-cyan-400 rounded-full"></div>
                  <div className="absolute right-1/4 top-0 transform -translate-y-3 w-2 h-2 bg-blue-400 rounded-full"></div>
                </div>
              </div>
              
              {/* Floating text elements */}
              <div className="absolute top-1/4 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
                <div className="bg-gray-900/80 backdrop-blur-sm border border-blue-500/30 rounded-lg px-3 py-1 text-xs text-blue-300 animate-pulse">
                  AI Analysis
                </div>
              </div>
              <div className="absolute top-1/3 right-1/4 transform translate-x-1/2 -translate-y-1/2">
                <div className="bg-gray-900/80 backdrop-blur-sm border border-purple-500/30 rounded-lg px-3 py-1 text-xs text-purple-300 animate-pulse" style={{ animationDelay: '1s' }}>
                  Risk Assessment
                </div>
              </div>
              <div className="absolute bottom-1/3 left-1/3 transform -translate-x-1/2 translate-y-1/2">
                <div className="bg-gray-900/80 backdrop-blur-sm border border-cyan-500/30 rounded-lg px-3 py-1 text-xs text-cyan-300 animate-pulse" style={{ animationDelay: '2s' }}>
                  Legal Research
                </div>
              </div>
              <div className="absolute bottom-1/4 right-1/3 transform translate-x-1/2 translate-y-1/2">
                <div className="bg-gray-900/80 backdrop-blur-sm border border-blue-500/30 rounded-lg px-3 py-1 text-xs text-blue-300 animate-pulse" style={{ animationDelay: '3s' }}>
                  Compliance
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl font-semibold text-gray-400 mb-8">Trusted by leading law firms</h2>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
            <div className="text-2xl font-bold text-gray-500">LAW & ASSOCIATES</div>
            <div className="text-2xl font-bold text-gray-500">LEGAL CORP</div>
            <div className="text-2xl font-bold text-gray-500">JUSTICE PARTNERS</div>
            <div className="text-2xl font-bold text-gray-500">ATTORNEY GROUP</div>
            <div className="text-2xl font-bold text-gray-500">LEGAL SOLUTIONS</div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-cyan-500/5"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 border-gray-600 text-gray-400">SERVICES</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent">
              Comprehensive Legal AI Services
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              We provide comprehensive, end-to-end AI solutions for legal professionals, helping modernize operations and unlock growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card 
                  key={index} 
                  className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50 hover:border-blue-500/50 transition-all duration-500 group backdrop-blur-sm hover:shadow-2xl hover:shadow-blue-500/20 transform hover:-translate-y-2"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-8">
                    <div className="mb-6">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:rotate-6">
                        <Icon className="w-8 h-8 text-blue-400 group-hover:text-purple-400 transition-colors duration-300" />
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-blue-300 transition-colors duration-300">{service.title}</h3>
                      <p className="text-gray-400 mb-4 group-hover:text-gray-300 transition-colors duration-300">{service.description}</p>
                    </div>
                    
                    <div className="space-y-3 mb-6">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-3 group-hover:translate-x-2 transition-transform duration-300" style={{ transitionDelay: `${idx * 50}ms` }}>
                          <div className="w-6 h-6 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
                            <CheckCircle className="w-4 h-4 text-white" />
                          </div>
                          <span className="text-sm text-gray-300 group-hover:text-white transition-colors duration-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <Button 
                      variant="outline" 
                      onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                      className="w-full border-gray-600 text-white hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:border-transparent transition-all duration-300 group-hover:shadow-lg group-hover:shadow-blue-500/25"
                    >
                      Learn More
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Additional Features Section */}
          <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <Badge variant="outline" className="mb-4 border-cyan-500/50 text-cyan-400">ADVANCED FEATURES</Badge>
                <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                  Next-Generation <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">AI Technology</span>
                </h3>
                <p className="text-lg text-gray-400 leading-relaxed">
                  Our cutting-edge AI algorithms are trained on millions of legal documents, providing unprecedented accuracy and insights for your practice.
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Cpu className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Machine Learning Engine</h4>
                    <p className="text-gray-400">Advanced neural networks trained on legal datasets for superior accuracy.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Database className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Real-time Processing</h4>
                    <p className="text-gray-400">Instant analysis and results with cloud-based infrastructure.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Shield className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Enterprise Security</h4>
                    <p className="text-gray-400">Bank-level encryption and compliance with legal industry standards.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative bg-gradient-to-br from-gray-900/50 to-gray-800/50 rounded-3xl p-8 border border-gray-700/50 backdrop-blur-sm">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl p-6 border border-blue-500/20">
                    <BarChart3 className="w-8 h-8 text-blue-400 mb-4" />
                    <div className="text-2xl font-bold text-white mb-2">99.7%</div>
                    <div className="text-sm text-gray-400">Uptime</div>
                  </div>
                  <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl p-6 border border-purple-500/20">
                    <TrendingUp className="w-8 h-8 text-purple-400 mb-4" />
                    <div className="text-2xl font-bold text-white mb-2">50ms</div>
                    <div className="text-sm text-gray-400">Response Time</div>
                  </div>
                  <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-2xl p-6 border border-cyan-500/20">
                    <Activity className="w-8 h-8 text-cyan-400 mb-4" />
                    <div className="text-2xl font-bold text-white mb-2">1M+</div>
                    <div className="text-sm text-gray-400">Documents Processed</div>
                  </div>
                  <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-2xl p-6 border border-green-500/20">
                    <Award className="w-8 h-8 text-green-400 mb-4" />
                    <div className="text-2xl font-bold text-white mb-2">500+</div>
                    <div className="text-sm text-gray-400">Law Firms</div>
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-gradient-to-br from-purple-400 to-cyan-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/80 via-gray-800/60 to-gray-900/80"></div>
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }}></div>
        
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 border-gray-600 text-gray-400">TESTIMONIALS</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what legal professionals are saying about AI Paralegal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index} 
                className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 group backdrop-blur-sm hover:shadow-2xl hover:shadow-purple-500/20 transform hover:-translate-y-2"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star 
                        key={i} 
                        className="w-5 h-5 text-yellow-400 fill-current group-hover:scale-110 transition-transform duration-300" 
                        style={{ transitionDelay: `${i * 50}ms` }}
                      />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-6 italic text-lg leading-relaxed group-hover:text-white transition-colors duration-300">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-lg">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold group-hover:text-blue-300 transition-colors duration-300">{testimonial.name}</h4>
                      <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">{testimonial.role}, {testimonial.company}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Stats Section */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-8 h-8 text-blue-400" />
              </div>
              <div className="text-3xl font-bold text-white mb-2">10,000+</div>
              <div className="text-gray-400">Active Users</div>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <FileText className="w-8 h-8 text-purple-400" />
              </div>
              <div className="text-3xl font-bold text-white mb-2">1M+</div>
              <div className="text-gray-400">Documents Analyzed</div>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Clock className="w-8 h-8 text-cyan-400" />
              </div>
              <div className="text-3xl font-bold text-white mb-2">99.9%</div>
              <div className="text-gray-400">Uptime</div>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Award className="w-8 h-8 text-green-400" />
              </div>
              <div className="text-3xl font-bold text-white mb-2">500+</div>
              <div className="text-gray-400">Law Firms</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/50 via-gray-800/30 to-gray-900/50"></div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
        
        <div className="max-w-4xl mx-auto relative">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 border-gray-600 text-gray-400">FAQs</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Got questions? We've got answers. Here are the most common questions about AI Paralegal.
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <Card 
                key={index} 
                className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 border-gray-700/50 hover:border-cyan-500/50 transition-all duration-500 group backdrop-blur-sm hover:shadow-2xl hover:shadow-cyan-500/20"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-8">
                  <details className="group">
                    <summary className="flex items-center justify-between cursor-pointer list-none">
                      <h3 className="text-lg font-semibold text-white group-open:text-cyan-400 transition-colors duration-300 pr-4">
                        {index + 1}. {faq.question}
                      </h3>
                      <div className="w-8 h-8 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <ChevronRight className="w-5 h-5 text-cyan-400 group-open:rotate-90 transition-transform duration-300" />
                      </div>
                    </summary>
                    <div className="mt-6 pt-6 border-t border-gray-700/50 group-open:border-cyan-500/30 transition-colors duration-300">
                      <p className="text-gray-300 leading-relaxed group-open:text-gray-200 transition-colors duration-300">
                        {faq.answer}
                      </p>
                    </div>
                  </details>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 rounded-3xl p-8 border border-gray-700/50 backdrop-blur-sm">
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                Still have questions?
              </h3>
              <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
                Our team of legal AI experts is here to help. Get in touch and we'll answer any questions you have.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Button
                  onClick={() => router.push('/login')}
                  className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl"
                >
                  Get Started
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  className="border-2 border-gray-600 text-white hover:bg-gray-800 px-8 py-3 rounded-xl font-semibold transition-all duration-300"
                >
                  Contact Support
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/80 via-gray-800/60 to-gray-900/80"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '5s' }}></div>
        
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 border-gray-600 text-gray-400">CONTACT</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent">
              Get in Touch
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Ready to transform your legal practice? Contact us to learn more about our AI solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold text-white mb-8">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-center space-x-4 group">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Mail className="w-6 h-6 text-blue-400" />
                    </div>
                    <span className="text-gray-300 group-hover:text-white transition-colors duration-300">contact@aiparalegal.com</span>
                  </div>
                  <div className="flex items-center space-x-4 group">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Phone className="w-6 h-6 text-purple-400" />
                    </div>
                    <span className="text-gray-300 group-hover:text-white transition-colors duration-300">+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center space-x-4 group">
                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <MapPin className="w-6 h-6 text-cyan-400" />
                    </div>
                    <span className="text-gray-300 group-hover:text-white transition-colors duration-300">San Francisco, CA</span>
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 rounded-2xl p-6 border border-gray-700/50 backdrop-blur-sm">
                <h4 className="text-lg font-semibold text-white mb-4">Why Choose AI Paralegal?</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-gray-300 text-sm">Industry-leading accuracy</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-gray-300 text-sm">24/7 customer support</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-gray-300 text-sm">Enterprise-grade security</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    <span className="text-gray-300 text-sm">Easy integration</span>
                  </div>
                </div>
              </div>
            </div>

            <Card className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 border-gray-700/50 backdrop-blur-sm hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500">
              <CardContent className="p-8">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">First Name*</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-gray-800 transition-all duration-300"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Last Name*</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-gray-800 transition-all duration-300"
                        placeholder="Doe"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Company Name*</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-gray-800 transition-all duration-300"
                      placeholder="Your Company"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email Address*</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-gray-800 transition-all duration-300"
                      placeholder="john@company.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Budget Range</label>
                    <select className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:bg-gray-800 transition-all duration-300">
                      <option value="$5,000-$10,000">$5,000 - $10,000</option>
                      <option value="$10,000-$25,000">$10,000 - $25,000</option>
                      <option value="$25,000-$50,000">$25,000 - $50,000</option>
                      <option value="$50,000+">$50,000+</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-gray-800 transition-all duration-300 resize-none"
                      placeholder="Tell us about your legal practice and how we can help..."
                    />
                  </div>
                  
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl">
                    Submit
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Brain className="w-7 h-7 text-white" />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  AI Paralegal
                </span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
                Transform your legal practice with AI-powered document analysis, risk assessment, and intelligent research capabilities.
              </p>
              <div className="flex items-center space-x-4">
                <a href="#" className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300">
                  <Twitter className="w-5 h-5 text-blue-400" />
                </a>
                <a href="#" className="w-10 h-10 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300">
                  <Linkedin className="w-5 h-5 text-purple-400" />
                </a>
                <a href="#" className="w-10 h-10 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300">
                  <Mail className="w-5 h-5 text-cyan-400" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-6">Quick Links</h3>
              <div className="space-y-4">
                <a href="#services" className="block text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-1 transform">Services</a>
                <a href="#testimonials" className="block text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-1 transform">Testimonials</a>
                <a href="#faq" className="block text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-1 transform">FAQs</a>
                <a href="#contact" className="block text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-1 transform">Contact</a>
                <a href="/login" className="block text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-1 transform">Login</a>
                <a href="/register" className="block text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-1 transform">Register</a>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-6">Contact Info</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-blue-400 mt-0.5" />
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <p className="text-white text-sm">contact@aiparalegal.com</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-purple-400 mt-0.5" />
                  <div>
                    <p className="text-gray-400 text-sm">Phone</p>
                    <p className="text-white text-sm">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-cyan-400 mt-0.5" />
                  <div>
                    <p className="text-gray-400 text-sm">Location</p>
                    <p className="text-white text-sm">San Francisco, CA</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 rounded-2xl p-8 border border-gray-700/50 backdrop-blur-sm mb-12">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-4">Stay Updated</h3>
              <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
                Get the latest updates on AI legal technology, new features, and industry insights delivered to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-gray-800 transition-all duration-300"
                />
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                  Subscribe
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="pt-8 border-t border-gray-800">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-6 mb-4 md:mb-0">
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Terms of Service</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Cookie Policy</a>
              </div>
              <div className="text-center md:text-right">
                <p className="text-gray-400 text-sm">
                  © 2024 AI Paralegal. All rights reserved. | Legal AI Solutions
                </p>
                <p className="text-gray-500 text-xs mt-1">
                  Powered by Advanced AI Technology
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}