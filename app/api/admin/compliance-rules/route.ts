import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/auth';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth || !['ADMIN', 'LAWYER'].includes(auth.user.role)) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 });
    }

    const rules = await db.complianceRule.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ rules });
  } catch (error) {
    console.error('Compliance rules error:', error);
    return NextResponse.json({ error: 'Failed to fetch rules' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth || auth.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const { name, description, category, jurisdiction, rulePattern, severity } = await request.json();

    if (!name || !description || !category || !rulePattern) {
      return NextResponse.json({ error: 'Name, description, category, and rulePattern are required' }, { status: 400 });
    }

    // Validate regex pattern
    try {
      new RegExp(rulePattern);
    } catch {
      return NextResponse.json({ error: 'Invalid regex pattern' }, { status: 400 });
    }

    const rule = await db.complianceRule.create({
      data: {
        name,
        description,
        category,
        jurisdiction: jurisdiction || 'US',
        rulePattern,
        severity: severity || 'MEDIUM',
      },
    });

    return NextResponse.json({ success: true, rule }, { status: 201 });
  } catch (error) {
    console.error('Create rule error:', error);
    return NextResponse.json({ error: 'Failed to create rule' }, { status: 500 });
  }
}
