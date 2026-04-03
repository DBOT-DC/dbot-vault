"use client";
import { useEffect, useState, useCallback } from 'react';
import Nav from '@/components/Nav';
import StatusCard from '@/components/StatusCard';
import AgentList from '@/components/AgentList';
import ActivityFeed from '@/components/ActivityFeed';
import QuickActions from '@/components/QuickActions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import type { Agent } from '@/lib/agents';
import type { SystemStatus } from '@/lib/system';
import type { ActivityItem } from '@/lib/activity';
import { 
  Cpu, 
  HardDrive, 
  MemoryStick, 
  Activity as ActivityIcon,
  RefreshCw,
  Clock,
  Zap
} from 'lucide-react';

export default function Dashboard() {
  const [status, setStatus] = useState<SystemStatus | null>(null);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const [statusRes, agentsRes, activityRes] = await Promise.all([
        fetch('/api/dashboard/status'),
        fetch('/api/dashboard/agents'),
        fetch('/api/dashboard/activity?limit=10'),
      ]);
      if (statusRes.ok) setStatus(await statusRes.json());
      if (agentsRes.ok) setAgents((await agentsRes.json()).agents);
      if (activityRes.ok) setActivity((await activityRes.json()).activity);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const es = new EventSource('/api/dashboard/stream');
    es.onmessage = (e) => {
      const data = JSON.parse(e.data);
      if (data.type === 'update') {
        setStatus(data.status);
        setAgents(data.agents);
        setActivity(data.activity);
      }
    };
    return () => es.close();
  }, [fetchData]);

  if (loading) {
    return (
      <div className="flex h-screen bg-background">
        <Nav />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <Skeleton className="h-8 w-64" />
                <Skeleton className="h-4 w-48" />
              </div>
              <Skeleton className="h-10 w-32" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32" />)}
            </div>
          </div>
        </main>
      </div>
    );
  }

  const activeAgents = agents.filter(a => a.status === 'running' || a.status === 'queued').length;

  return (
    <div className="flex h-screen bg-background">
      <Nav />
      <main className="flex-1 overflow-auto p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">
                <span className="gradient-text">Welcome back</span>
              </h1>
              <p className="text-muted-foreground mt-1">
                Here&apos;s what&apos;s happening with your agents today.
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={fetchData} className="gap-2">
              <RefreshCw className="w-4 h-4" />
              Refresh
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatusCard
              label="CPU Usage"
              value={`${status?.cpu || 0}%`}
              subValue="Current utilization"
              icon={Cpu}
              variant="purple"
              progress={status?.cpu}
            />
            <StatusCard
              label="Memory"
              value={`${status?.memory?.used || 0}GB`}
              subValue={`of ${status?.memory?.total || 16}GB`}
              icon={MemoryStick}
              variant="cyan"
              progress={status?.memory?.percent}
            />
            <StatusCard
              label="Disk Space"
              value={`${status?.disk?.percent || 0}%`}
              subValue={`${status?.disk?.used || 0}GB of ${status?.disk?.total || 256}GB`}
              icon={HardDrive}
              variant={status?.disk?.percent && status.disk.percent > 80 ? 'yellow' : 'green'}
              progress={status?.disk?.percent}
            />
            <StatusCard
              label="Active Agents"
              value={activeAgents}
              subValue={`${agents.length} total`}
              icon={Zap}
              variant="green"
            />
          </div>

          {/* System Info Card */}
          <Card className="bg-gradient-to-br from-[#141420] to-[#0F0F1A] border-purple-500/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-8 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>Uptime: {status?.uptime || '...'}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <ActivityIcon className="w-4 h-4" />
                  <span>Last heartbeat: {status?.lastHeartbeat ? new Date(status.lastHeartbeat).toLocaleTimeString() : '...'}</span>
                </div>
                <div className="ml-auto flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-emerald-400 font-medium">System Online</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <AgentList agents={agents} />
              <ActivityFeed items={activity} />
            </div>
            <div>
              <QuickActions />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
