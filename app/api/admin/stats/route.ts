import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/auth';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth || auth.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const [
      totalUsers,
      totalDocuments,
      analyzedDocuments,
      totalRisks,
      totalComplianceChecks,
      totalChatSessions,
      totalDrafts,
      recentAuditLogs,
      riskDistribution,
      documentsByType,
    ] = await Promise.all([
      db.user.count(),
      db.document.count(),
      db.document.count({ where: { status: 'ANALYZED' } }),
      db.risk.count(),
      db.complianceCheck.count(),
      db.chatSession.count(),
      db.draftedDocument.count(),
      db.auditLog.findMany({
        take: 20,
        orderBy: { createdAt: 'desc' },
        include: { user: { select: { name: true, email: true } } },
      }),
      db.risk.groupBy({ by: ['severity'], _count: true }),
      db.document.groupBy({ by: ['documentType'], _count: true }),
    ]);

    return NextResponse.json({
      stats: {
        totalUsers,
        totalDocuments,
        analyzedDocuments,
        totalRisks,
        totalComplianceChecks,
        totalChatSessions,
        totalDrafts,
      },
      riskDistribution: riskDistribution.map((r) => ({
        severity: r.severity,
        count: r._count,
      })),
      documentsByType: documentsByType.map((d) => ({
        type: d.documentType,
        count: d._count,
      })),
      recentActivity: recentAuditLogs,
    });
  } catch (error) {
    console.error('Admin stats error:', error);
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}
