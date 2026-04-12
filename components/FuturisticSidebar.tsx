'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/contexts/ThemeContext';
import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  AlertTriangle,
  GitCompare,
  Menu,
  X,
  Sparkles,
  Zap,
  Brain,
  Shield,
  ChevronRight,
  ChevronLeft,
  Upload,
  Search,
  FilePlus,
  Settings
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const navigationItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    href: '/dashboard',
    badge: null
  },
  {
    id: 'documents',
    label: 'Documents',
    icon: Upload,
    href: '/documents',
    badge: null
  },
  {
    id: 'chat',
    label: 'AI Chat',
    icon: MessageSquare,
    href: '/chat',
    badge: null
  },
  {
    id: 'search',
    label: 'Legal Search',
    icon: Search,
    href: '/search',
    badge: 'RAG'
  },
  {
    id: 'drafts',
    label: 'Draft Documents',
    icon: FilePlus,
    href: '/drafts',
    badge: null
  },
  {
    id: 'sources',
    label: 'Sources',
    icon: FileText,
    href: '/sources',
    badge: null
  },
  {
    id: 'highlights',
    label: 'Highlights',
    icon: AlertTriangle,
    href: '/highlights',
    badge: null
  },
  {
    id: 'diff',
    label: 'Document Diff',
    icon: GitCompare,
    href: '/diff',
    badge: null
  },
  {
    id: 'admin',
    label: 'Admin Panel',
    icon: Settings,
    href: '/admin',
    badge: null
  }
];

export default function FuturisticSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { theme } = useTheme();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  const toggleMobile = () => {
    setMobileOpen(!mobileOpen);
  };

  const sidebarVariants = {
    expanded: { width: isMobile ? 280 : 320 },
    collapsed: { width: 80 }
  };

  const contentVariants = {
    expanded: { opacity: 1, x: 0 },
    collapsed: { opacity: 0, x: -20 }
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-3 left-3 z-50 lg:hidden h-8 w-8 sm:h-9 sm:w-9"
        onClick={toggleMobile}
      >
        {mobileOpen ? <X className="h-4 w-4 sm:h-5 sm:w-5" /> : <Menu className="h-4 w-4 sm:h-5 sm:w-5" />}
      </Button>

      {/* Sidebar */}
      <motion.aside
        variants={sidebarVariants}
        animate={isMobile ? (mobileOpen ? "expanded" : "collapsed") : (isCollapsed ? "collapsed" : "expanded")}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={`
          fixed top-16 left-0 h-[calc(100vh-4rem)] z-40
          bg-background/95 backdrop-blur-xl border-r border-border/50
          ${isMobile ? 'lg:hidden' : 'hidden lg:block'}
          ${isMobile && !mobileOpen ? 'w-0 overflow-hidden' : ''}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-border/50">
            <motion.div
              variants={contentVariants}
              animate={isCollapsed ? "collapsed" : "expanded"}
              transition={{ duration: 0.2, delay: isCollapsed ? 0 : 0.1 }}
              className="flex items-center justify-between"
            >
              {!isCollapsed && (
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <Brain className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      AI Paralegal
                    </h2>
                    <p className="text-xs text-muted-foreground">Legal Assistant</p>
                  </div>
                </div>
              )}
              
              {!isMobile && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleCollapse}
                  className="h-8 w-8"
                >
                  {isCollapsed ? (
                    <ChevronRight className="h-4 w-4" />
                  ) : (
                    <ChevronLeft className="h-4 w-4" />
                  )}
                </Button>
              )}
            </motion.div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navigationItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              
              return (
                <motion.div
                  key={item.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Link href={item.href}>
                    <div
                      className={`
                        relative flex items-center space-x-3 px-3 py-2.5 rounded-lg
                        transition-all duration-200 group cursor-pointer
                        ${isActive 
                          ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30' 
                          : 'hover:bg-muted/50'
                        }
                      `}
                    >
                      <div className={`
                        flex items-center justify-center w-8 h-8 rounded-lg
                        ${isActive 
                          ? 'bg-gradient-to-br from-blue-500 to-purple-600' 
                          : 'bg-muted group-hover:bg-gradient-to-br group-hover:from-blue-500 group-hover:to-purple-600'
                        }
                        transition-all duration-200
                      `}>
                        <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-muted-foreground group-hover:text-white'} transition-colors`} />
                      </div>
                      
                      <motion.div
                        variants={contentVariants}
                        animate={isCollapsed ? "collapsed" : "expanded"}
                        transition={{ duration: 0.2 }}
                        className="flex-1 flex items-center justify-between"
                      >
                        {!isCollapsed && (
                          <>
                            <span className={`text-sm font-medium ${isActive ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'} transition-colors`}>
                              {item.label}
                            </span>
                            {item.badge && (
                              <Badge variant={item.badge === 'New' ? 'default' : 'secondary'} className="text-xs">
                                {item.badge}
                              </Badge>
                            )}
                          </>
                        )}
                      </motion.div>

                      {/* Active indicator */}
                      {isActive && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-600 rounded-r-full"
                        />
                      )}
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-border/50">
            <motion.div
              variants={contentVariants}
              animate={isCollapsed ? "collapsed" : "expanded"}
              transition={{ duration: 0.2 }}
            >
              {!isCollapsed && (
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <Shield className="w-3 h-3" />
                    <span>Secure & Compliant</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <Sparkles className="w-3 h-3" />
                    <span>AI-Powered Analysis</span>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </motion.aside>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobile && mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}