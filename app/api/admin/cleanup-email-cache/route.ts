import { NextRequest, NextResponse } from 'next/server';
import { cleanupEmailCache } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    // Clean up expired email cache entries
    await cleanupEmailCache();
    
    return NextResponse.json({ 
      success: true, 
      message: 'Email cache cleanup completed successfully' 
    });
  } catch (error) {
    console.error('Email cache cleanup error:', error);
    return NextResponse.json({ 
      error: 'Failed to cleanup email cache' 
    }, { status: 500 });
  }
}
