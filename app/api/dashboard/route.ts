import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/auth';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const userId = auth.user.userId;
    const isAdmin = auth.user.role === 'ADMIN';
    const userFilter = isAdmin ? {} : { userId };
    const docFilter = isAdmin ? {} : { document: { userId } };

    const [
      totalDocuments,
      analyzedDocuments,
      totalRisks,
      totalComplianceChecks,
      recentDocuments,
      riskDistribution,
      avgProcessingTime,
      recentRisks,
    ] = await Promise.all([
      db.document.count({ where: userFilter }),
      db.document.count({ where: { ...userFilter, status: 'ANALYZED' } }),
      db.risk.count({ where: docFilter }),
      db.complianceCheck.count({ where: isAdmin ? {} : { userId } }),
      db.document.findMany({
        where: userFilter,
        take: 5,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          originalName: true,
          status: true,
          riskScore: true,
          documentType: true,
          createdAt: true,
        },
      }),
      db.risk.groupBy({
        by: ['severity'],
        where: docFilter,
        _count: true,
      }),
      db.document.aggregate({
        where: { ...userFilter, processingTime: { not: null } },
        _avg: { processingTime: true },
      }),
      db.risk.findMany({
        where: docFilter,
        take: 10,
        orderBy: { createdAt: 'desc' },
        include: {
          document: { select: { originalName: true } },
        },
      }),
    ]);

    return NextResponse.json({
      metrics: {
        totalDocuments,
        analyzedDocuments,
        totalRisks,
        totalComplianceChecks,
        avgProcessingTime: avgProcessingTime._avg.processingTime || 0,
      },
      recentDocuments,
      riskDistribution: riskDistribution.map((r) => ({
        severity: r.severity,
        count: r._count,
      })),
      recentRisks,
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    return NextResponse.json({ error: 'Failed to fetch dashboard data' }, { status: 500 });
  }
}
