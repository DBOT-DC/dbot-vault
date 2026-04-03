import { NextResponse } from 'next/server';
import { getAgents, getAgentStats } from '@/lib/agents';

export const dynamic = 'force-dynamic';

export async function GET() {
  const agents = getAgents();
  const stats = getAgentStats();
  const headers = {"Access-Control-Allow-Origin": "*"}; return NextResponse.json({ agents, stats });
}
