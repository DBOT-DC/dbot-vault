"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Bot, 
  Zap, 
  Activity, 
  LogOut,
  PawPrint
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/agents', label: 'Agents', icon: Bot },
  { href: '/workflows', label: 'Workflows', icon: Zap },
  { href: '/activity', label: 'Activity', icon: Activity },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="w-64 bg-gradient-to-b from-[#0F0F1A] via-[#141420] to-[#0F0F1A] border-r border-purple-500/20 flex flex-col h-full">
      {/* Logo Section */}
      <div className="p-6 border-b border-purple-500/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
            <PawPrint className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold gradient-text">DBOT</h1>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Control Center</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 p-4">
        <div className="space-y-1">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                  isActive 
                    ? "bg-gradient-to-r from-purple-500/20 to-cyan-500/20 text-white border border-purple-500/30 shadow-lg shadow-purple-500/10" 
                    : "text-muted-foreground hover:text-white hover:bg-white/5"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive ? "text-purple-400" : "")} />
                <span>{item.label}</span>
                {isActive && (
                  <Badge variant="purple" className="ml-auto text-[10px] px-1.5 py-0.5">
                    Live
                  </Badge>
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* User Section */}
      <div className="p-4 border-t border-purple-500/10">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
          <Avatar className="w-10 h-10 ring-2 ring-purple-500/30">
            <AvatarFallback>PY</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">Penny</p>
            <p className="text-xs text-muted-foreground truncate">Administrator</p>
          </div>
          <button className="p-2 rounded-lg text-muted-foreground hover:text-white hover:bg-white/10 transition-colors">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </nav>
  );
}
