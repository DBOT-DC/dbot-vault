"use client";
import { LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface StatusCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  icon: LucideIcon;
  trend?: 'up' | 'down' | 'stable';
  progress?: number;
  variant?: 'purple' | 'cyan' | 'green' | 'yellow' | 'red';
}

const variantStyles = {
  purple: {
    gradient: 'from-purple-500/20 to-purple-500/5',
    border: 'border-purple-500/30',
    icon: 'text-purple-400',
    glow: 'shadow-purple-500/10',
  },
  cyan: {
    gradient: 'from-cyan-500/20 to-cyan-500/5',
    border: 'border-cyan-500/30',
    icon: 'text-cyan-400',
    glow: 'shadow-cyan-500/10',
  },
  green: {
    gradient: 'from-emerald-500/20 to-emerald-500/5',
    border: 'border-emerald-500/30',
    icon: 'text-emerald-400',
    glow: 'shadow-emerald-500/10',
  },
  yellow: {
    gradient: 'from-yellow-500/20 to-yellow-500/5',
    border: 'border-yellow-500/30',
    icon: 'text-yellow-400',
    glow: 'shadow-yellow-500/10',
  },
  red: {
    gradient: 'from-red-500/20 to-red-500/5',
    border: 'border-red-500/30',
    icon: 'text-red-400',
    glow: 'shadow-red-500/10',
  },
};

export default function StatusCard({ 
  label, 
  value, 
  subValue, 
  icon: Icon, 
  trend,
  progress,
  variant = 'purple' 
}: StatusCardProps) {
  const styles = variantStyles[variant];

  return (
    <Card className={cn(
      "p-5 bg-gradient-to-br border backdrop-blur-sm hover:shadow-xl transition-all duration-300",
      styles.gradient,
      styles.border,
      styles.glow
    )}>
      <div className="flex items-start justify-between mb-3">
        <div className={cn(
          "w-10 h-10 rounded-xl flex items-center justify-center bg-white/5 border border-white/10",
          styles.icon
        )}>
          <Icon className="w-5 h-5" />
        </div>
        {trend && (
          <span className={cn(
            "text-xs font-medium px-2 py-1 rounded-full",
            trend === 'up' && "bg-emerald-500/20 text-emerald-400",
            trend === 'down' && "bg-red-500/20 text-red-400",
            trend === 'stable' && "bg-gray-500/20 text-gray-400"
          )}>
            {trend === 'up' && '↑'}
            {trend === 'down' && '↓'}
            {trend === 'stable' && '→'}
          </span>
        )}
      </div>
      
      <div className="space-y-1">
        <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">{label}</p>
        <p className="text-2xl font-bold text-white">{value}</p>
        {subValue && (
          <p className="text-xs text-muted-foreground">{subValue}</p>
        )}
      </div>

      {progress !== undefined && (
        <div className="mt-4">
          <Progress value={progress} className="h-1.5" />
          <p className="text-[10px] text-muted-foreground mt-1">{progress}% used</p>
        </div>
      )}
    </Card>
  );
}
