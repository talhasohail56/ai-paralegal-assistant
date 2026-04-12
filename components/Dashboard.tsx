'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  CheckCircle, 
  AlertTriangle, 
  BookOpen, 
  Clock, 
  TrendingUp,
  Activity,
  Shield
} from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const chartData = [
  { name: 'Jan', documents: 4, risks: 2 },
  { name: 'Feb', documents: 7, risks: 3 },
  { name: 'Mar', documents: 5, risks: 1 },
  { name: 'Apr', documents: 8, risks: 4 },
  { name: 'May', documents: 6, risks: 2 },
  { name: 'Jun', documents: 9, risks: 5 },
];

const riskData = [
  { name: 'High Risk', value: 2, color: '#ef4444' },
  { name: 'Medium Risk', value: 3, color: '#f59e0b' },
  { name: 'Low Risk', value: 2, color: '#10b981' },
];

export default function Dashboard() {
  const { metrics } = useAppStore();

  // Provide default values if metrics is not available
  const defaultMetrics = {
    total_documents: 0,
    documents_analyzed: 0,
    risks_identified: 0,
    sources_found: 0,
    analysis_time: 0,
    confidence_score: 0
  };

  const currentMetrics = metrics || defaultMetrics;

  const metricCards = [
    {
      title: 'Total Documents',
      value: currentMetrics.total_documents,
      icon: FileText,
      description: 'Documents in system',
      trend: '+12%',
      trendUp: true
    },
    {
      title: 'Analyzed',
      value: currentMetrics.documents_analyzed,
      icon: CheckCircle,
      description: 'Successfully processed',
      trend: '+8%',
      trendUp: true
    },
    {
      title: 'Risks Identified',
      value: currentMetrics.risks_identified,
      icon: AlertTriangle,
      description: 'Potential issues found',
      trend: '-15%',
      trendUp: false
    },
    {
      title: 'Sources Found',
      value: currentMetrics.sources_found,
      icon: BookOpen,
      description: 'Legal authorities',
      trend: '+23%',
      trendUp: true
    },
    {
      title: 'Analysis Time',
      value: `${currentMetrics.analysis_time}m`,
      icon: Clock,
      description: 'Average processing time',
      trend: '-5%',
      trendUp: true
    },
    {
      title: 'Confidence Score',
      value: `${Math.round(currentMetrics.confidence_score * 100)}%`,
      icon: Shield,
      description: 'AI accuracy rating',
      trend: '+3%',
      trendUp: true
    }
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-sm sm:text-base text-gray-400">
            Overview of your legal document analysis
          </p>
        </div>
        <Badge variant="outline" className="text-xs sm:text-sm w-fit border-green-500/50 text-green-400">
          <Activity className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
          System Active
        </Badge>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
        {metricCards.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
                  <Card className="hover:shadow-md transition-shadow bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50 backdrop-blur-sm">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-xs sm:text-sm font-medium">
                        {metric.title}
                      </CardTitle>
                      <Icon className="h-3 w-3 sm:h-4 sm:w-4 text-white/70" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-xl sm:text-2xl font-bold">{metric.value}</div>
                      <p className="text-xs text-white/70">
                        {metric.description}
                      </p>
                      <div className="flex items-center mt-2">
                        <TrendingUp 
                          className={`h-3 w-3 mr-1 ${
                            metric.trendUp ? 'text-green-500' : 'text-red-500'
                          }`} 
                        />
                        <span className={`text-xs ${
                          metric.trendUp ? 'text-green-500' : 'text-red-500'
                        }`}>
                          {metric.trend}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
            </motion.div>
          );
        })}
      </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6">
        {/* Document Analysis Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-sm sm:text-base">Document Analysis Trends</CardTitle>
                  <CardDescription className="text-xs sm:text-sm text-white/70">
                    Monthly analysis of documents and identified risks
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="documents" fill="#3b82f6" name="Documents" />
                  <Bar dataKey="risks" fill="#ef4444" name="Risks" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Risk Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-sm sm:text-base">Risk Distribution</CardTitle>
                  <CardDescription className="text-xs sm:text-sm text-white/70">
                    Breakdown of identified risks by severity
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={riskData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {riskData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription className="text-white/70">
              Latest analysis results and system updates
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Contract analysis completed</p>
                  <p className="text-xs text-white/60">2 minutes ago</p>
                </div>
                <Badge variant="outline">7 risks found</Badge>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">12 legal sources retrieved</p>
                  <p className="text-xs text-white/60">5 minutes ago</p>
                </div>
                <Badge variant="outline">High relevance</Badge>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Document comparison updated</p>
                  <p className="text-xs text-white/60">10 minutes ago</p>
                </div>
                <Badge variant="outline">3 changes</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
