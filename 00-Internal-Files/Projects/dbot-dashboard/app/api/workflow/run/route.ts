import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { workflowName, workflowId } = body;
    
    // In production, this would trigger antfarm workflow
    console.log(`Triggering workflow: ${workflowName || workflowId}`);
    
    return NextResponse.json({ 
      success: true, 
      message: `Workflow "${workflowName || workflowId}" triggered`,
      executionId: `exec-${Date.now()}`,
    });
  } catch {
    return NextResponse.json({ error: 'Failed to trigger workflow' }, { status: 500 });
  }
}
