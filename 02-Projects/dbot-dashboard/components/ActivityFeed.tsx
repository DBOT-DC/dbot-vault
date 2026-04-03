"use client";
import type { ActivityItem } from '@/lib/activity';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Info, 
  Bell,
  LucideIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ActivityFeedProps {
  items: ActivityItem[];
}

const typeConfig: Record<string, { 
  icon: LucideIcon;
  variant: 'success' | 'warning' | 'destructive' | 'info' | 'purple';
  className: string;
  bgClass: string;
}> = {
  success: { 
    icon: CheckCircle2, 
    variant: 'success',
    className: 'text-emerald-400',
    bgClass: 'bg-emerald-500/20'
  },
  warning: { 
    icon: AlertTriangle, 
    variant: 'warning',
    className: 'text-yellow-400',
    bgClass: 'bg-yellow-500/20'
  },
  error: { 
    icon: XCircle, 
    variant: 'destructive',
    className: 'text-red-400',
    bgClass: 'bg-red-500/20'
  },
  info: { 
    icon: Info, 
    variant: 'info',
    className: 'text-cyan-400',
    bgClass: 'bg-cyan-500/20'
  },
  approval: { 
    icon: Bell, 
    variant: 'purple',
    className: 'text-purple-400',
    bgClass: 'bg-purple-500/20'
  },
};

export default function ActivityFeed({ items }: ActivityFeedProps) {
  return (
    <Card className="bg-gradient-to-br from-[#141420] to-[#0F0F1A] border-cyan-500/20 backdrop-blur-sm">
      <CardHeader className="pb-4 border-b border-cyan-500/10">
        <CardTitle className="text-white flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center">
            <Bell className="w-4 h-4 text-cyan-400" />
          </div>
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="max-h-80 overflow-y-auto">
          {items.map((item, index) => {
            const config = typeConfig[item.type] || typeConfig.info;
            const Icon = config.icon;
            
            return (
              <div 
                key={item.id} 
                className={cn(
                  "p-4 flex items-start gap-3 hover:bg-white/5 transition-colors",
                  index !== items.length - 1 && "border-b border-purple-500/5"
                )}
              >
                <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0", config.bgClass)}>
                  <Icon className={cn("w-4 h-4", config.className)} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className={cn("text-sm", config.className)}>
                    {item.message}
                  </p>
                </div>

                <span className="text-xs text-muted-foreground flex-shrink-0 tabular-nums">
                  {item.time}
                </span>
              </div>
            );
          })}
          
          {items.length === 0 && (
            <div className="p-8 text-center text-muted-foreground">
              <Bell className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>No recent activity</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
