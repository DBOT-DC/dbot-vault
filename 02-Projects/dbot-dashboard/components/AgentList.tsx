"use client";
import type { Agent } from '@/lib/agents';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bot, Clock, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AgentListProps {
  agents: Agent[];
}

const statusConfig = {
  running: { 
    label: 'Running', 
    variant: 'success' as const,
    icon: Loader2,
    className: 'text-emerald-400'
  },
  queued: { 
    label: 'Queued', 
    variant: 'warning' as const,
    icon: Clock,
    className: 'text-yellow-400'
  },
  complete: { 
    label: 'Complete', 
    variant: 'info' as const,
    icon: CheckCircle2,
    className: 'text-cyan-400'
  },
  failed: { 
    label: 'Failed', 
    variant: 'destructive' as const,
    icon: AlertCircle,
    className: 'text-red-400'
  },
};

export default function AgentList({ agents }: AgentListProps) {
  const activeAgents = agents.filter(a => a.status === 'running' || a.status === 'queued');

  return (
    <Card className="bg-gradient-to-br from-[#141420] to-[#0F0F1A] border-purple-500/20 backdrop-blur-sm">
      <CardHeader className="pb-4 border-b border-purple-500/10">
        <div className="flex items-center justify-between">
          <CardTitle className="text-white flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <Bot className="w-4 h-4 text-purple-400" />
            </div>
            Active Agents
          </CardTitle>
          <Badge variant="purple">{activeAgents.length} active</Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-purple-500/10">
          {agents.slice(0, 5).map((agent) => {
            const config = statusConfig[agent.status];
            const Icon = config.icon;
            
            return (
              <div 
                key={agent.id} 
                className="p-4 flex items-center gap-4 hover:bg-white/5 transition-colors"
              >
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center",
                  agent.status === 'running' && "bg-emerald-500/20",
                  agent.status === 'queued' && "bg-yellow-500/20",
                  agent.status === 'complete' && "bg-cyan-500/20",
                  agent.status === 'failed' && "bg-red-500/20"
                )}>
                  <Icon className={cn(
                    "w-5 h-5",
                    agent.status === 'running' && "text-emerald-400 animate-spin",
                    config.className
                  )} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white font-mono truncate">
                    {agent.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {agent.type} • started {agent.startedAt}
                  </p>
                </div>

                <Badge variant={config.variant} className="font-medium">
                  {config.label}
                </Badge>
                
                <span className="text-xs text-muted-foreground tabular-nums">
                  {agent.duration}
                </span>
              </div>
            );
          })}
          
          {agents.length === 0 && (
            <div className="p-8 text-center text-muted-foreground">
              <Bot className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>No active agents</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
