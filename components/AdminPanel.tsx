'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Users,
  FileText,
  Shield,
  Activity,
  MessageSquare,
  AlertTriangle,
  Settings,
  RefreshCw,
  Loader2
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface AdminStats {
  totalUsers: number;
  totalDocuments: number;
  analyzedDocuments: number;
  totalRisks: number;
  totalComplianceChecks: number;
  totalChatSessions: number;
  totalDrafts: number;
}

const RISK_COLORS: Record<string, string> = {
  CRITICAL: '#ef4444',
  HIGH: '#f97316',
  MEDIUM: '#eab308',
  LOW: '#22c55e',
};

export default function AdminPanel() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [riskDist, setRiskDist] = useState<{ severity: string; count: number }[]>([]);
  const [docTypes, setDocTypes] = useState<{ type: string; count: number }[]>([]);
  const [recentActivity, setRecentActivity] = useState<Record<string, unknown>[]>([]);
  const [users, setUsers] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingRole, setUpdatingRole] = useState<string | null>(null);

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/admin/stats');
      const data = await res.json();
      setStats(data.stats);
      setRiskDist(data.riskDistribution || []);
      setDocTypes(data.documentsByType || []);
      setRecentActivity(data.recentActivity || []);
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch('/api/admin/users');
      const data = await res.json();
      setUsers(data.users || []);
    } catch (err) {
      console.error('Failed to fetch users:', err);
    }
  };

  useEffect(() => {
    Promise.all([fetchStats(), fetchUsers()]).finally(() => setLoading(false));
  }, []);

  const updateRole = async (userId: string, role: string) => {
    setUpdatingRole(userId);
    try {
      await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, role }),
      });
      await fetchUsers();
    } catch (err) {
      console.error('Role update failed:', err);
    }
    setUpdatingRole(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-blue-400" />
      </div>
    );
  }

  const metricCards = [
    { title: 'Users', value: stats?.totalUsers || 0, icon: Users, color: 'text-blue-400' },
    { title: 'Documents', value: stats?.totalDocuments || 0, icon: FileText, color: 'text-green-400' },
    { title: 'Analyzed', value: stats?.analyzedDocuments || 0, icon: Shield, color: 'text-purple-400' },
    { title: 'Risks Found', value: stats?.totalRisks || 0, icon: AlertTriangle, color: 'text-yellow-400' },
    { title: 'Compliance Checks', value: stats?.totalComplianceChecks || 0, icon: Shield, color: 'text-cyan-400' },
    { title: 'Chat Sessions', value: stats?.totalChatSessions || 0, icon: MessageSquare, color: 'text-pink-400' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
            Admin Panel
          </h1>
          <p className="text-sm text-gray-400">System management and analytics</p>
        </div>
        <Button size="sm" variant="outline" onClick={() => { fetchStats(); fetchUsers(); }}>
          <RefreshCw className="w-3 h-3 mr-1" /> Refresh
        </Button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {metricCards.map((m, i) => {
          const Icon = m.icon;
          return (
            <motion.div key={m.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50">
                <CardContent className="p-3 text-center">
                  <Icon className={`w-5 h-5 mx-auto mb-1 ${m.color}`} />
                  <div className="text-xl font-bold">{m.value}</div>
                  <div className="text-[10px] text-gray-500">{m.title}</div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risk Distribution */}
        <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Risk Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={riskDist.map(r => ({ name: r.severity, value: r.count }))}
                  cx="50%"
                  cy="50%"
                  outerRadius={70}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {riskDist.map((entry, i) => (
                    <Cell key={i} fill={RISK_COLORS[entry.severity] || '#6b7280'} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Document Types */}
        <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Documents by Type</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={docTypes}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="type" tick={{ fontSize: 10 }} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* User Management */}
      <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center">
            <Users className="w-4 h-4 mr-2" /> User Management
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Name</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Email</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Role</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Verified</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Docs</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user: Record<string, unknown>) => (
                  <tr key={user.id as string} className="border-b border-gray-800 hover:bg-gray-800/30">
                    <td className="p-3 text-xs">{(user.name as string) || 'N/A'}</td>
                    <td className="p-3 text-xs text-gray-400">{user.email as string}</td>
                    <td className="p-3">
                      <Badge className={`text-[10px] ${
                        user.role === 'ADMIN' ? 'bg-red-500/20 text-red-400' :
                        user.role === 'LAWYER' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-gray-500/20 text-gray-400'
                      }`}>{user.role as string}</Badge>
                    </td>
                    <td className="p-3">
                      <Badge variant="outline" className={`text-[10px] ${user.isVerified ? 'text-green-400' : 'text-yellow-400'}`}>
                        {user.isVerified ? 'Yes' : 'No'}
                      </Badge>
                    </td>
                    <td className="p-3 text-xs">{((user._count as Record<string, unknown>)?.documents as number) || 0}</td>
                    <td className="p-3">
                      <select
                        value={user.role as string}
                        onChange={(e) => updateRole(user.id as string, e.target.value)}
                        disabled={updatingRole === (user.id as string)}
                        className="text-[10px] bg-gray-800 border border-gray-700 rounded p-1"
                      >
                        <option value="USER">User</option>
                        <option value="LAWYER">Lawyer</option>
                        <option value="ADMIN">Admin</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 border-gray-700/50">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center">
            <Activity className="w-4 h-4 mr-2" /> Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent className="p-3 max-h-[300px] overflow-y-auto">
          {recentActivity.map((log: Record<string, unknown>, idx: number) => (
            <div key={idx} className="flex items-center justify-between py-2 border-b border-gray-800 last:border-0">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <span className="text-xs">{log.action as string}</span>
                <span className="text-[10px] text-gray-500">{log.resource as string}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-gray-500">
                  {(log.user as Record<string, unknown>)?.email as string || 'System'}
                </span>
                <span className="text-[10px] text-gray-600">
                  {new Date(log.createdAt as string).toLocaleString()}
                </span>
              </div>
            </div>
          ))}
          {recentActivity.length === 0 && <p className="text-xs text-gray-500 text-center py-4">No activity yet</p>}
        </CardContent>
      </Card>
    </div>
  );
}
