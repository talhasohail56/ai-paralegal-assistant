import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/auth';
import { db } from '@/lib/db';
import { generateDraft, DraftParams } from '@/lib/services/document-drafter';
import { logAudit } from '@/lib/services/audit-logger';

export async function POST(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const body = await request.json();
    const params: DraftParams = body;

    if (!params.type || !params.parties || params.parties.length < 1) {
      return NextResponse.json(
        { error: 'Draft type and at least one party are required' },
        { status: 400 }
      );
    }

    const draft = await generateDraft(params);

    // Save to database
    const saved = await db.draftedDocument.create({
      data: {
        userId: auth.user.userId,
        templateType: (['CONTRACT', 'NDA', 'RENTAL_AGREEMENT', 'LEGAL_BRIEF', 'COMPLIANCE_REPORT'].includes(params.type) ? params.type : 'CONTRACT') as 'CONTRACT' | 'NDA' | 'RENTAL_AGREEMENT' | 'LEGAL_BRIEF' | 'COMPLIANCE_REPORT' | 'OTHER',
        title: draft.title,
        content: draft.content,
        parameters: params as object,
      },
    });

    await logAudit({
      userId: auth.user.userId,
      action: 'DRAFT_CREATED',
      resource: 'drafted_document',
      resourceId: saved.id,
      details: { type: params.type, title: draft.title },
    });

    return NextResponse.json({
      success: true,
      draft: {
        id: saved.id,
        title: saved.title,
        content: saved.content,
        templateType: saved.templateType,
        createdAt: saved.createdAt,
      },
    }, { status: 201 });
  } catch (error) {
    console.error('Draft error:', error);
    return NextResponse.json({ error: 'Failed to generate draft' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const drafts = await db.draftedDocument.findMany({
      where: { userId: auth.user.userId },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        title: true,
        templateType: true,
        version: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return NextResponse.json({ drafts });
  } catch (error) {
    console.error('Drafts list error:', error);
    return NextResponse.json({ error: 'Failed to fetch drafts' }, { status: 500 });
  }
}
