"use client";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { 
  Play, 
  FileText, 
  CheckCircle, 
  Bell,
  Sparkles,
  ArrowRight,
  Loader2
} from 'lucide-react';
import { cn } from '@/lib/utils';

const actions = [
  { 
    id: 'run-workflow',
    label: 'Run Workflow', 
    icon: Play, 
    variant: 'gradient' as const,
    description: 'Start a new workflow'
  },
  { 
    id: 'view-logs',
    label: 'View Logs', 
    icon: FileText, 
    variant: 'outline' as const,
    description: 'Check system logs'
  },
  { 
    id: 'approve-pending',
    label: 'Approve Pending', 
    icon: CheckCircle, 
    variant: 'outline' as const,
    description: 'Review pending tasks'
  },
  { 
    id: 'test-notification',
    label: 'Test Notification', 
    icon: Bell, 
    variant: 'outline' as const,
    description: 'Send a test alert'
  },
];

export default function QuickActions() {
  const [loading, setLoading] = useState<string | null>(null);
  const [notification, setNotification] = useState<{type: 'success' | 'error', message: string} | null>(null);

  const handleAction = async (id: string) => {
    setLoading(id);
    setNotification(null);
    
    try {
      switch (id) {
        case 'run-workflow':
          // Open workflows page
          window.location.href = '/workflows';
          break;
        case 'view-logs':
          // Open activity page
          window.location.href = '/activity';
          break;
        case 'approve-pending':
          // Trigger API call
          const res = await fetch('/api/dashboard/approve', { method: 'POST' });
          if (res.ok) {
            setNotification({ type: 'success', message: 'Pending items approved!' });
          } else {
            setNotification({ type: 'error', message: 'Failed to approve' });
          }
          break;
        case 'test-notification':
          // Send test notification
          const notifRes = await fetch('/api/dashboard/notify', { 
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: 'Test notification from DBOT Dashboard' })
          });
          if (notifRes.ok) {
            setNotification({ type: 'success', message: 'Notification sent!' });
          } else {
            setNotification({ type: 'error', message: 'Failed to send notification' });
          }
          break;
      }
    } catch (err) {
      setNotification({ type: 'error', message: 'Action failed' });
    } finally {
      setLoading(null);
      // Clear notification after 3 seconds
      setTimeout(() => setNotification(null), 3000);
    }
  };

  return (
    <Card className="bg-gradient-to-br from-[#141420] to-[#0F0F1A] border-purple-500/20 backdrop-blur-sm">
      <CardHeader className="pb-4 border-b border-purple-500/10">
        <CardTitle className="text-white flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-purple-400" />
          </div>
          Quick Actions
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        {actions.map((action) => {
          const Icon = action.icon;
          const isLoading = loading === action.id;
          
          return (
            <Button 
              key={action.id}
              variant={action.variant}
              onClick={() => handleAction(action.id)}
              disabled={loading !== null}
              className={cn(
                "w-full justify-between group transition-all",
                action.variant === 'gradient' && "text-white"
              )}
            >
              <span className="flex items-center gap-2">
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Icon className="w-4 h-4" />
                )}
                {action.label}
              </span>
              <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </Button>
          );
        })}
        
        {notification && (
          <div className={cn(
            "p-3 rounded-lg text-sm animate-fade-in",
            notification.type === 'success' && "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30",
            notification.type === 'error' && "bg-red-500/20 text-red-400 border border-red-500/30"
          )}>
            {notification.message}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
