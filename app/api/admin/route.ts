import { NextResponse } from 'next/server';
import { dataStore } from '@/lib/dataStore';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const feedbacks = dataStore.getAllFeedbacks();
    const stats = dataStore.getStats();

    return NextResponse.json(
      {
        success: true,
        data: {
          feedbacks,
          stats,
        },
      },
      {
        status: 200,
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    );
  } catch (error) {
    console.error('Admin data fetch error:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch data',
      },
      { status: 500 }
    );
  }
}
