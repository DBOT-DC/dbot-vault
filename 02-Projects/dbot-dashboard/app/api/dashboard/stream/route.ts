import { NextResponse } from 'next/server';
import { getSystemStatus } from '@/lib/system';
import { getAgents } from '@/lib/agents';
import { getActivity } from '@/lib/activity';

export const dynamic = 'force-dynamic';

export async function GET() {
  const stream = new ReadableStream({
    start(controller) {
      const encoder = new TextEncoder();
      
      const sendEvent = (data: object) => {
        const msg = `data: ${JSON.stringify(data)}\n\n`;
        controller.enqueue(encoder.encode(msg));
      };

      // Send initial data
      sendEvent({ type: 'init', timestamp: new Date().toISOString() });

      // Send updates every 5 seconds
      const interval = setInterval(async () => {
        try {
          const [status, agents, activity] = await Promise.all([
            getSystemStatus(),
            Promise.resolve(getAgents()),
            Promise.resolve(getActivity(10)),
          ]);
          sendEvent({ type: 'update', status, agents, activity, timestamp: new Date().toISOString() });
        } catch {
          // ignore
        }
      }, 5000);

      // Keep connection alive
      const keepAlive = setInterval(() => {
        try {
          controller.enqueue(encoder.encode(': keepalive\n\n'));
        } catch {
          clearInterval(interval);
          clearInterval(keepAlive);
        }
      }, 30000);

      // Cleanup on close
      return () => {
        clearInterval(interval);
        clearInterval(keepAlive);
      };
    },
  });

  return new NextResponse(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
