import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/auth';
import { db } from '@/lib/db';
import { unlink } from 'fs/promises';

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const document = await db.document.findUnique({
      where: { id: params.id },
      include: {
        clauses: { orderBy: { startPos: 'asc' } },
        risks: { orderBy: { severity: 'desc' } },
        complianceChecks: {
          include: { rule: true },
          orderBy: { createdAt: 'desc' },
        },
        user: { select: { id: true, name: true, email: true } },
      },
    });

    if (!document) {
      return NextResponse.json({ error: 'Document not found' }, { status: 404 });
    }

    // Check access: own document or admin/lawyer
    if (document.userId !== auth.user.userId && !['ADMIN', 'LAWYER'].includes(auth.user.role)) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 });
    }

    return NextResponse.json({ document });
  } catch (error) {
    console.error('Document fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch document' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const auth = await authenticateRequest(request);
    if (!auth) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const document = await db.document.findUnique({ where: { id: params.id } });

    if (!document) {
      return NextResponse.json({ error: 'Document not found' }, { status: 404 });
    }

    if (document.userId !== auth.user.userId && auth.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 });
    }

    // Delete file from disk
    try {
      await unlink(document.storagePath);
    } catch {
      // File may already be deleted
    }

    // Delete from DB (cascades to clauses, risks, embeddings, compliance checks)
    await db.document.delete({ where: { id: params.id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Document delete error:', error);
    return NextResponse.json({ error: 'Failed to delete document' }, { status: 500 });
  }
}
