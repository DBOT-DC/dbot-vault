import { NextResponse } from 'next/server';
import { getWorkflows, getRecentExecutions } from '@/lib/workflows';

export const dynamic = 'force-dynamic';

export async function GET() {
  const workflows = getWorkflows();
  const executions = getRecentExecutions();
  const headers = {"Access-Control-Allow-Origin": "*"}; return NextResponse.json({ workflows, executions });
}
