'use client';

import { motion } from 'framer-motion';
import FuturisticSidebar from '@/components/FuturisticSidebar';
import FuturisticNavbar from '@/components/FuturisticNavbar';
import Highlights from '@/components/Highlights';

export default function HighlightsPage() {
  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <FuturisticNavbar />
      <div className="flex pt-16">
        <FuturisticSidebar />
        <div className="flex-1 flex flex-col overflow-hidden ml-20 lg:ml-80">
          <motion.main
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex-1 overflow-auto p-6"
          >
            <Highlights />
          </motion.main>
        </div>
      </div>
    </div>
  );
}
