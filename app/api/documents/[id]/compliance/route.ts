import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/auth';
import { db } from '@/lib/db';
import { runFullComplianceCheck } from '@/lib/services/compliance-engine';
import { logAudit } from '@/lib/services/audit-logger';

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    // Only lawyers and admins can run compliance checks
    if (!['ADMIN', 'LAWYER'].includes(auth.user.role)) {
      return NextResponse.json({ error: 'Only lawyers and admins can run compliance checks' }, { status: 403 });
    }

    const document = await db.document.findUnique({ where: { id: params.id } });
    if (!document) {
      return NextResponse.json({ error: 'Document not found' }, { status: 404 });
    }

    if (!document.extractedText) {
      return NextResponse.json({ error: 'Document text not yet extracted' }, { status: 400 });
    }

    const compliance = await runFullComplianceCheck(document.extractedText);

    // Store compliance results
    const allResults = [...compliance.ruleBasedResults, ...compliance.aiResults];
    for (const result of allResults) {
      await db.complianceCheck.create({
        data: {
          documentId: params.id,
          userId: auth.user.userId,
          ruleId: result.ruleId || null,
          status: result.status,
          matchedLaw: result.matchedLaw,
          details: result.details,
          confidenceScore: result.confidenceScore,
          aiAnalysis: result.aiAnalysis || null,
        },
      });
    }

    await logAudit({
      userId: auth.user.userId,
      action: 'COMPLIANCE_CHECK',
      resource: 'document',
      resourceId: params.id,
      details: { overallScore: compliance.overallScore, totalChecks: allResults.length },
    });

    return NextResponse.json({ success: true, compliance });
  } catch (error) {
    console.error('Compliance check error:', error);
    return NextResponse.json({ error: 'Compliance check failed' }, { status: 500 });
  }
}

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const checks = await db.complianceCheck.findMany({
      where: { documentId: params.id },
      include: { rule: true },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ checks });
  } catch (error) {
    console.error('Compliance fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch compliance results' }, { status: 500 });
  }
}
