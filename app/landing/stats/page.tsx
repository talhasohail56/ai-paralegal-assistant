'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { 
  Award,
  Clock,
  FileText,
  Globe,
  ArrowLeft,
  ArrowRight,
  Home
} from 'lucide-react';

export default function StatsPage() {
  const router = useRouter();

  const stats = [
    { number: "99.7%", label: "Accuracy Rate", icon: Award },
    { number: "10x", label: "Faster Analysis", icon: Clock },
    { number: "50k+", label: "Documents Processed", icon: FileText },
    { number: "24/7", label: "AI Availability", icon: Globe }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-cyan-50/40 to-blue-50/40">
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute top-0 left-0 right-0 z-50 p-6"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Button
            onClick={() => router.push('/landing')}
            variant="ghost"
            className="text-gray-600 hover:text-gray-800"
          >
            <Home className="w-4 h-4 mr-2" />
            Home
          </Button>
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={() => router.push('/landing/features')}
              className="text-gray-600 hover:text-gray-800"
            >
              Features
            </Button>
            <Button
              variant="ghost"
              onClick={() => router.push('/landing/testimonials')}
              className="text-gray-600 hover:text-gray-800"
            >
              Testimonials
            </Button>
            <Button
              onClick={() => router.push('/login')}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Get Started
            </Button>
          </div>
        </div>
      </motion.nav>

      {/* Stats Content */}
      <div className="pt-20 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl font-bold text-gray-800 mb-6">
              Trusted by Legal Professionals
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join thousands of lawyers who have transformed their practice with AI Paralegal Assistant.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex justify-between items-center mt-16"
          >
            <Button
              onClick={() => router.push('/landing/features')}
              variant="outline"
              size="lg"
              className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 rounded-xl font-semibold transition-all duration-300"
            >
              <ArrowLeft className="mr-2 w-5 h-5" />
              Previous
            </Button>
            <Button
              onClick={() => router.push('/landing/testimonials')}
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Next: Testimonials
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
