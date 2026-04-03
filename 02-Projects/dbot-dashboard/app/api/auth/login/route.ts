import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const PASSWORD = process.env.DASHBOARD_PASSWORD || 'dbot2026';

export async function POST(request: Request) {
  const { password } = await request.json();
  if (password === PASSWORD) {
    const cookieStore = await cookies();
    cookieStore.set('dbot_auth', PASSWORD, { 
      httpOnly: true, 
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 1 week
    });
    return NextResponse.json({ success: true });
  }
  return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
}
