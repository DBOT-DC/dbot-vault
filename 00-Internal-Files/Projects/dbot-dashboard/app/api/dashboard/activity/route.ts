import { NextResponse } from 'next/server';
import { getActivity } from '@/lib/activity';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const limit = parseInt(searchParams.get('limit') || '20');
  const activity = getActivity(limit);
  const headers = {"Access-Control-Allow-Origin": "*"}; return NextResponse.json({ activity });
}
