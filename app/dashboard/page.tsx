'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import FuturisticSidebar from '@/components/FuturisticSidebar';
import FuturisticNavbar from '@/components/FuturisticNavbar';
import Dashboard from '@/components/Dashboard';
import { useAppStore } from '@/store/useAppStore';

export default function DashboardPage() {
  // No placeholder data - dashboard will show empty state until real data is loaded

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/3 via-purple-500/3 to-cyan-500/3"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }}></div>
      
      <div className="relative">
        <FuturisticNavbar />
        <div className="flex pt-14 sm:pt-16">
          <FuturisticSidebar />
          <div className="flex-1 flex flex-col overflow-hidden ml-0 lg:ml-80">
            <motion.main
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex-1 overflow-auto p-3 sm:p-4 lg:p-6"
            >
              <Dashboard />
            </motion.main>
          </div>
        </div>
      </div>
    </div>
  );
}