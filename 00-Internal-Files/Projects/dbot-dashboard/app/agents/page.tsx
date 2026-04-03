"use client";
import { useEffect, useState } from 'react';
import Nav from '@/components/Nav';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import type { Agent } from '@/lib/agents';
import type { AgentStats } from '@/lib/agents';
import { Bot, RefreshCw, Clock, CheckCircle2, AlertCircle, Loader2, Zap, TrendingUp, Timer } from 'lucide-react';
import { cn } from '@/lib/utils';

const statusConfig = {
  running: { label: 'Running', variant: 'success' as const, icon: Loader2 },
  queued: { label: 'Queued', variant: 'warning' as const, icon: Clock },
  complete: { label: 'Complete', variant: 'info' as const, icon: CheckCircle2 },
  failed: { label: 'Failed', variant: 'destructive' as const, icon: AlertCircle },
};

export default function AgentsPage() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [stats, setStats] = useState<AgentStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/dashboard/agents')
      .then(r => r.json())
      .then(d => { setAgents(d.agents || []); setStats(d.stats); })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen">
        <Nav />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-5xl mx-auto space-y-6">
            <Skeleton className="h-8 w-64" />
            <div className="grid grid-cols-4 gap-4">
              {[1,2,3,4].map(i => <Skeleton key={i} className="h-32" />)}
            </div>
            <Skeleton className="h-96" />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex h-screen">
      <Nav />
      <main className="flex-1 overflow-auto p-6">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold gradient-text">Agents</h1>
              <p className="text-muted-foreground mt-1">Monitor and manage all DBOT agents</p>
            </div>
            <Button variant="outline" size="sm" className="gap-2">
              <RefreshCw className="w-4 h-4" />
              Refresh
            </Button>
          </div>

          {/* Stats */}
          {stats && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border-emerald-500/20">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Active</p>
                      <p className="text-2xl font-bold text-white">{stats.active}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 border-purple-500/20">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                      <Bot className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Total (24h)</p>
                      <p className="text-2xl font-bold text-white">{stats.total24h}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-cyan-500/10 to-cyan-500/5 border-cyan-500/20">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Success Rate</p>
                      <p className="text-2xl font-bold text-white">{stats.successRate}%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 border-yellow-500/20">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                      <Timer className="w-5 h-5 text-yellow-400" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Avg Runtime</p>
                      <p className="text-2xl font-bold text-white">{stats.avgRuntime}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Agent Table */}
          <Card className="bg-gradient-to-br from-[#141420] to-[#0F0F1A] border-purple-500/20">
            <CardHeader className="border-b border-purple-500/10">
              <CardTitle className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-purple-400" />
                </div>
                All Agents
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-white/5">
                    <tr>
                      <th className="text-left px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Agent</th>
                      <th className="text-left px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Type</th>
                      <th className="text-left px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                      <th className="text-left px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-purple-500/10">
                    {agents.map((agent) => {
                      const config = statusConfig[agent.status];
                      const Icon = config.icon;
                      return (
                        <tr key={agent.id} className="hover:bg-white/5 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className={cn(
                                "w-8 h-8 rounded-lg flex items-center justify-center",
                                agent.status === 'running' && "bg-emerald-500/20",
                                agent.status === 'queued' && "bg-yellow-500/20",
                                agent.status === 'complete' && "bg-cyan-500/20",
                                agent.status === 'failed' && "bg-red-500/20"
                              )}>
                                <Icon className={cn(
                                  "w-4 h-4",
                                  agent.status === 'running' && "text-emerald-400 animate-spin",
                                  config.icon !== Loader2 && (agent.status === 'queued' ? "text-yellow-400" : agent.status === 'complete' ? "text-cyan-400" : "text-red-400")
                                )} />
                              </div>
                              <span className="font-mono text-sm text-white">{agent.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <Badge variant="secondary" className="font-normal">{agent.type}</Badge>
                          </td>
                          <td className="px-6 py-4">
                            <Badge variant={config.variant}>{config.label}</Badge>
                          </td>
                          <td className="px-6 py-4 text-sm text-muted-foreground tabular-nums">
                            {agent.duration}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
