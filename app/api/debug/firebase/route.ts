import { NextResponse } from 'next/server';
import { getLoveCount, getViews, incrementLoveCount, incrementViews } from '@/lib/database';

export async function GET() {
  try {
    const views = await getViews();
    const love = await getLoveCount();

    return NextResponse.json({ success: true, views, love });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: String(err?.message || err) }, { status: 500 });
  }
}

export async function POST() {
  try {
    // increment both counters so you can test writes
    const love = await incrementLoveCount();
    await incrementViews();
    const views = await getViews();

    return NextResponse.json({ success: true, views, love });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: String(err?.message || err) }, { status: 500 });
  }
}
