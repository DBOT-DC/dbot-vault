import { NextResponse } from 'next/server';
import { getSystemStatus } from '@/lib/system';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const status = await getSystemStatus();
    const headers = {"Access-Control-Allow-Origin": "*"}; return NextResponse.json(status);
  } catch (error) {
    const headers = {"Access-Control-Allow-Origin": "*"}; return NextResponse.json({ error: 'Failed to get system status' }, { status: 500 });
  }
}
