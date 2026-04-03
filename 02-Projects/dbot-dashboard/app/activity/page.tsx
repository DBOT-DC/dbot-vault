"use client";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Nav from '@/components/Nav';
import type { ActivityItem } from '@/lib/activity';
import { useEffect, useState } from 'react';
import { Bell, CheckCircle2, AlertTriangle, XCircle, Info, Loader2, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';

const typeConfig: Record<string, { icon: typeof CheckCircle2; variant: 'success' | 'warning' | 'destructive' | 'info' | 'purple'; className: string; bgClass: string }> = {
  success: { icon: CheckCircle2, variant: 'success', className: 'text-emerald-400', bgClass: 'bg-emerald-500/20' },
  warning: { icon: AlertTriangle, variant: 'warning', className: 'text-yellow-400', bgClass: 'bg-yellow-500/20' },
  error: { icon: XCircle, variant: 'destructive', className: 'text-red-400', bgClass: 'bg-red-500/20' },
  info: { icon: Info, variant: 'info', className: 'text-cyan-400', bgClass: 'bg-cyan-500/20' },
  approval: { icon: Bell, variant: 'purple', className: 'text-purple-400', bgClass: 'bg-purple-500/20' },
};

export default function ActivityPage() {
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/dashboard/activity?limit=50')
      .then(r => r.json())
      .then(d => setActivities(d.activity || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex h-screen">
      <Nav />
      <main className="flex-1 overflow-auto p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold gradient-text">Activity</h1>
              <p className="text-muted-foreground mt-1">System events and notifications</p>
            </div>
            <Badge variant="secondary" className="gap-2">
              <Filter className="w-3 h-3" />
              Filter
            </Badge>
          </div>

          {/* Activity Feed */}
          <Card className="bg-gradient-to-br from-[#141420] to-[#0F0F1A] border-purple-500/20">
            <CardHeader className="border-b border-purple-500/10">
              <CardTitle className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                  <Bell className="w-4 h-4 text-purple-400" />
                </div>
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-purple-500/10">
                {activities.map((item, index) => {
                  const config = typeConfig[item.type] || typeConfig.info;
                  const Icon = config.icon;
                  return (
                    <div 
                      key={item.id} 
                      className={cn(
                        "p-4 flex items-start gap-4 hover:bg-white/5 transition-colors",
                        index === 0 && "bg-white/5"
                      )}
                    >
                      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0", config.bgClass)}>
                        <Icon className={cn("w-5 h-5", config.className)} />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <p className={cn("text-sm", config.className)}>{item.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">{item.time}</p>
                      </div>

                      <Badge variant={config.variant} className="flex-shrink-0">
                        {item.type}
                      </Badge>
                    </div>
                  );
                })}
                
                {activities.length === 0 && !loading && (
                  <div className="p-12 text-center text-muted-foreground">
                    <Bell className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No recent activity</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
