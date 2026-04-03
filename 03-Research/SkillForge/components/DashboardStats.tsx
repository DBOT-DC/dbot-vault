'use client';

import { ArrowDown, ArrowUp } from 'lucide-react';

interface DashboardStatsProps {
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
}

export default function DashboardStats({ title, value, change, icon }: DashboardStatsProps) {
  const isPositive = change >= 0;

  return (
    <div className="rounded-xl p-6" style={{ backgroundColor: '#1A1A1A' }}>
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 rounded-lg" style={{ backgroundColor: '#8B5CF6' + '20' }}>
          <div style={{ color: '#8B5CF6' }}>{icon}</div>
        </div>
        <div
          className={`flex items-center gap-1 text-sm font-medium ${
            isPositive ? 'text-green-400' : 'text-red-400'
          }`}
        >
          {isPositive ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
          {Math.abs(change)}%
        </div>
      </div>
      <p className="text-gray-400 text-sm mb-1">{title}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
    </div>
  );
}
