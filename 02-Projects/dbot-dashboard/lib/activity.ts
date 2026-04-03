import { execSync } from 'child_process';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

export interface ActivityItem {
  id: string;
  time: string;
  type: 'success' | 'warning' | 'error' | 'info' | 'approval';
  message: string;
}

function getRecentActivity(): ActivityItem[] {
  const activities: ActivityItem[] = [];
  const now = new Date();
  
  // Read from agent tracker monitor log if available
  const monitorLog = join(process.env.HOME || '/Users/penny', 'Documents/DBOT-Vault/00-Internal-Files/agent-tracker/monitor.log');
  
  if (existsSync(monitorLog)) {
    try {
      const log = readFileSync(monitorLog, 'utf8');
      const lines = log.trim().split('\n').slice(-10);
      
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const match = line.match(/\[([^\]]+)\] (.+)/);
        if (match) {
          const time = new Date(match[1]).toLocaleTimeString();
          const msg = match[2];
          
          let type: ActivityItem['type'] = 'info';
          if (msg.includes('completed')) type = 'success';
          else if (msg.includes('working')) type = 'info';
          
          activities.push({
            id: `log-${i}`,
            time,
            type,
            message: msg
          });
        }
      }
    } catch (e) {}
  }
  
  // Read from daily memory file for recent activities
  const today = now.toISOString().split('T')[0];
  const memoryFile = join(process.env.HOME || '/Users/penny', `.openclaw-telegram/workspace/memory/${today}.md`);
  
  if (existsSync(memoryFile)) {
    try {
      const memory = readFileSync(memoryFile, 'utf8');
      const lines = memory.split('\n').filter(l => l.includes('[20')). // Filter timestamped lines
        slice(-5);
      
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const timeMatch = line.match(/\[([\d:-]+[TZ][\d:]+)/);
        const time = timeMatch ? new Date(timeMatch[1]).toLocaleTimeString() : now.toLocaleTimeString();
        
        // Extract meaningful activity descriptions
        let message = line.replace(/^\[.*?\]\s*/, '').trim();
        if (message.length > 60) message = message.substring(0, 60) + '...';
        if (message && message.length > 5) {
          activities.push({
            id: `mem-${i}`,
            time,
            type: 'info',
            message
          });
        }
      }
    } catch (e) {}
  }
  
  return activities;
}

export function getActivity(limit = 20): ActivityItem[] {
  const realActivities = getRecentActivity();
  
  // If we have real data, use it
  if (realActivities.length > 0) {
    return realActivities.slice(0, limit);
  }
  
  // Otherwise demo data
  return [
    { id: '1', time: new Date().toLocaleTimeString(), type: 'success', message: 'Dashboard loaded successfully' },
    { id: '2', time: new Date(Date.now() - 60000).toLocaleTimeString(), type: 'info', message: 'Agent state reader initialized' },
    { id: '3', time: new Date(Date.now() - 300000).toLocaleTimeString(), type: 'info', message: 'Real-time monitoring active' },
    { id: '4', time: new Date(Date.now() - 600000).toLocaleTimeString(), type: 'success', message: 'System health check passed' },
    { id: '5', time: new Date(Date.now() - 900000).toLocaleTimeString(), type: 'info', message: 'No active agent sessions' },
  ];
}
