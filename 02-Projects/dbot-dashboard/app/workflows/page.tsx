"use client";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import Nav from '@/components/Nav';
import { useEffect, useState } from 'react';
import { Zap, Play, Clock, CheckCircle2, AlertTriangle, Plus, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Workflow, WorkflowExecution } from '@/lib/workflows';

const statusConfig = {
  running: { label: 'Running', variant: 'success' as const, icon: Zap, className: 'text-emerald-400' },
  queued: { label: 'Queued', variant: 'warning' as const, icon: Clock, className: 'text-yellow-400' },
  complete: { label: 'Complete', variant: 'info' as const, icon: CheckCircle2, className: 'text-cyan-400' },
  failed: { label: 'Failed', variant: 'destructive' as const, icon: AlertTriangle, className: 'text-red-400' },
};

export default function WorkflowsPage() {
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [executions, setExecutions] = useState<WorkflowExecution[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/dashboard/workflows').then(r => r.json()),
    ])
      .then(([data]) => {
        if (data.workflows) setWorkflows(data.workflows);
        if (data.executions) setExecutions(data.executions);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen">
        <Nav />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-6xl mx-auto space-y-6">
            <Skeleton className="h-8 w-64" />
            <div className="grid grid-cols-4 gap-4">
              {[1,2,3,4].map(i => <Skeleton key={i} className="h-24" />)}
            </div>
            <Skeleton className="h-96" />
          </div>
        </main>
      </div>
    );
  }

  const stats = {
    running: executions.filter(e => e.status === 'running').length,
    queued: executions.filter(e => e.status === 'queued').length,
    complete: executions.filter(e => e.status === 'success').length,
    failed: executions.filter(e => e.status === 'failed').length,
  };

  return (
    <div className="flex h-screen">
      <Nav />
      <main className="flex-1 overflow-auto p-6">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold gradient-text">Workflows</h1>
              <p className="text-muted-foreground mt-1">Manage and monitor automated workflows</p>
            </div>
            <Button className="gap-2 bg-gradient-to-r from-purple-500 to-cyan-500 text-white hover:opacity-90">
              <Plus className="w-4 h-4" />
              New Workflow
            </Button>
          </div>

          {/* Workflow Stats */}
          <div className="grid grid-cols-4 gap-4">
            <Card className="bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border-emerald-500/20">
              <CardContent className="p-5">
                <p className="text-xs text-muted-foreground">Running</p>
                <p className="text-3xl font-bold text-emerald-400 mt-1">{stats.running}</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 border-yellow-500/20">
              <CardContent className="p-5">
                <p className="text-xs text-muted-foreground">Queued</p>
                <p className="text-3xl font-bold text-yellow-400 mt-1">{stats.queued}</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-cyan-500/10 to-cyan-500/5 border-cyan-500/20">
              <CardContent className="p-5">
                <p className="text-xs text-muted-foreground">Complete</p>
                <p className="text-3xl font-bold text-cyan-400 mt-1">{stats.complete}</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-red-500/10 to-red-500/5 border-red-500/20">
              <CardContent className="p-5">
                <p className="text-xs text-muted-foreground">Failed</p>
                <p className="text-3xl font-bold text-red-400 mt-1">{stats.failed}</p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Executions */}
          <Card className="bg-gradient-to-br from-[#141420] to-[#0F0F1A] border-purple-500/20">
            <CardHeader className="border-b border-purple-500/10">
              <CardTitle className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-purple-400" />
                </div>
                Recent Executions
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-purple-500/10">
                {executions.length === 0 ? (
                  <div className="p-8 text-center text-muted-foreground">
                    <Zap className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No recent workflow executions</p>
                  </div>
                ) : executions.map((exec) => {
                  const config = statusConfig[exec.status] || statusConfig.complete;
                  const Icon = config.icon;
                  return (
                    <div key={exec.id} className="p-4 flex items-center gap-4 hover:bg-white/5 transition-colors">
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center",
                        exec.status === 'running' && "bg-emerald-500/20",
                        exec.status === 'queued' && "bg-yellow-500/20",
                        exec.status === 'success' && "bg-cyan-500/20",
                        exec.status === 'failed' && "bg-red-500/20"
                      )}>
                        <Icon className={cn(
                          "w-5 h-5",
                          exec.status === 'running' && "animate-pulse",
                          config.className
                        )} />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <p className="font-mono text-sm text-white">{exec.workflowName}</p>
                        <p className="text-xs text-muted-foreground">Started: {exec.startedAt}</p>
                      </div>

                      <Badge variant={config.variant}>{config.label}</Badge>
                      
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">{exec.duration}</p>
                        <p className="text-xs text-muted-foreground">Duration</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Configured Workflows */}
          <Card className="bg-gradient-to-br from-[#141420] to-[#0F0F1A] border-purple-500/20">
            <CardHeader className="border-b border-purple-500/10">
              <CardTitle className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-purple-400" />
                </div>
                Scheduled Workflows
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-purple-500/10">
                {workflows.length === 0 ? (
                  <div className="p-8 text-center text-muted-foreground">
                    <Clock className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No scheduled workflows configured</p>
                  </div>
                ) : workflows.map((workflow) => (
                  <div key={workflow.id} className="p-4 flex items-center gap-4 hover:bg-white/5 transition-colors">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center",
                      workflow.status === 'active' && "bg-emerald-500/20",
                      workflow.status === 'idle' && "bg-gray-500/20",
                      workflow.status === 'error' && "bg-red-500/20",
                      workflow.status === 'disabled' && "bg-gray-500/20"
                    )}>
                      {workflow.status === 'active' && <Zap className="w-5 h-5 text-emerald-400" />}
                      {workflow.status === 'idle' && <Clock className="w-5 h-5 text-gray-400" />}
                      {workflow.status === 'error' && <AlertTriangle className="w-5 h-5 text-red-400" />}
                      {workflow.status === 'disabled' && <Clock className="w-5 h-5 text-gray-400" />}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-white">{workflow.name}</p>
                      <p className="text-xs text-muted-foreground font-mono">{workflow.trigger}</p>
                    </div>

                    <Badge variant={workflow.status === 'active' ? 'success' : 'secondary'}>
                      {workflow.status}
                    </Badge>
                    
                    <div className="text-right text-sm">
                      <p className="text-muted-foreground">Last: {workflow.lastRun}</p>
                      <p className="text-xs text-muted-foreground">{workflow.runCount} runs</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
