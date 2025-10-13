'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Star,
  ArrowLeft,
  ArrowRight,
  Home
} from 'lucide-react';

export default function TestimonialsPage() {
  const router = useRouter();

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Senior Partner, Law Firm",
      content: "This AI has revolutionized our contract review process. What used to take days now takes minutes.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Legal Director, Tech Corp",
      content: "The risk assessment capabilities are incredible. We've caught issues we never would have found manually.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Compliance Officer",
      content: "Game-changing technology. Our compliance rate has improved by 40% since implementation.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-purple-50/40 to-pink-50/40">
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
              onClick={() => router.push('/landing/stats')}
              className="text-gray-600 hover:text-gray-800"
            >
              Stats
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

      {/* Testimonials Content */}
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
            <p className="text-xl text-gray-600">
              Join thousands of lawyers who have transformed their practice with AI Paralegal Assistant.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <Card className="bg-white/80 backdrop-blur-xl border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 h-full">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-gray-600 mb-6 italic">
                      "{testimonial.content}"
                    </p>
                    <div>
                      <div className="font-semibold text-gray-800">
                        {testimonial.name}
                      </div>
                      <div className="text-gray-500">
                        {testimonial.role}
                      </div>
                    </div>
                  </CardContent>
                </Card>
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
              onClick={() => router.push('/landing/stats')}
              variant="outline"
              size="lg"
              className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 rounded-xl font-semibold transition-all duration-300"
            >
              <ArrowLeft className="mr-2 w-5 h-5" />
              Previous
            </Button>
            <Button
              onClick={() => router.push('/login')}
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Get Started Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
