import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    // Get cache statistics
    const totalEntries = await db.emailCache.count();
    const activeEntries = await db.emailCache.count({
      where: {
        expiresAt: {
          gt: new Date()
        }
      }
    });
    const expiredEntries = totalEntries - activeEntries;
    
    // Get entries by type
    const entriesByType = await db.emailCache.groupBy({
      by: ['type'],
      _count: {
        type: true
      },
      where: {
        expiresAt: {
          gt: new Date()
        }
      }
    });
    
    // Get recent entries
    const recentEntries = await db.emailCache.findMany({
      take: 10,
      orderBy: {
        sentAt: 'desc'
      },
      select: {
        email: true,
        type: true,
        subject: true,
        sentAt: true,
        expiresAt: true
      }
    });
    
    return NextResponse.json({
      success: true,
      stats: {
        totalEntries,
        activeEntries,
        expiredEntries,
        entriesByType: entriesByType.map(entry => ({
          type: entry.type,
          count: entry._count.type
        })),
        recentEntries
      }
    });
  } catch (error) {
    console.error('Email cache stats error:', error);
    return NextResponse.json({ 
      error: 'Failed to get email cache stats' 
    }, { status: 500 });
  }
}
