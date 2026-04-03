import { execSync } from 'child_process';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

export interface Agent {
  id: string;
  name: string;
  status: 'running' | 'queued' | 'complete' | 'failed';
  startedAt: string;
  duration: string;
  type: string;
  team?: string;
  priority?: string;
}

export interface AgentStats {
  active: number;
  total24h: number;
  successRate: number;
  avgRuntime: string;
}

interface ClawteamTask {
  id: string;
  subject: string;
  description?: string;
  status: string;
  priority?: string;
  team?: string;
  lockedBy?: string;
  startedAt?: string;
  createdAt?: string;
  completed?: number;
}

interface TrackedAgent {
  id: string;
  name: string;
  type: string;
  team?: string;
  status: 'running' | 'complete' | 'failed';
  startedAt: string;
  startedAtLocal: string;
  duration: string;
  completedAt?: string;
}

function formatDuration(startedAt: string, completedAt?: string): string {
  if (!startedAt) return '-';
  
  const start = new Date(startedAt).getTime();
  const end = completedAt ? new Date(completedAt).getTime() : Date.now();
  const diffMs = end - start;
  
  if (diffMs < 0) return '00:00';
  
  const totalSeconds = Math.floor(diffMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function getTrackedAgents(): Agent[] {
  try {
    const trackerFile = join(process.env.HOME || '/Users/penny', 'Documents/DBOT-Vault/00-Internal-Files/agent-state/active-agents.json');
    if (!existsSync(trackerFile)) return [];
    
    const data = JSON.parse(readFileSync(trackerFile, 'utf8'));
    const agents: Agent[] = [];
    
    for (const a of data.agents || []) {
      agents.push({
        id: a.id,
        name: a.name,
        type: a.type || 'tracked',
        status: a.status,
        startedAt: a.startedAtLocal || a.startedAt,
        duration: a.completedAt ? formatDuration(a.startedAt, a.completedAt) : formatDuration(a.startedAt),
        team: a.team || 'openclaw'
      });
    }
    
    return agents;
  } catch (e) {
    return [];
  }
}

function getClawteamAgents(): Agent[] {
  try {
    const clawteamDir = join(process.env.HOME || '/Users/penny', '.clawteam/tasks');
    if (!existsSync(clawteamDir)) return [];
    
    const teams = execSync(`ls "${clawteamDir}" 2>/dev/null`, { encoding: 'utf8' }).trim().split('\n');
    const agents: Agent[] = [];
    
    for (const team of teams) {
      if (!team) continue;
      const teamPath = join(clawteamDir, team);
      try {
        const files = execSync(`ls "${teamPath}" 2>/dev/null`, { encoding: 'utf8' }).trim().split('\n');
        for (const file of files) {
          if (!file.endsWith('.json')) continue;
          try {
            const task: ClawteamTask = JSON.parse(readFileSync(join(teamPath, file), 'utf8'));
            if (task.subject) {
              const started = task.startedAt || task.createdAt;
              const startTime = started ? new Date(started) : null;
              
              let duration = '-';
              if (task.status === 'completed' && task.completed) {
                duration = formatDuration(started, new Date(task.completed * 1000).toISOString());
              } else if (startTime) {
                duration = formatDuration(started);
              }
              
              agents.push({
                id: `${team}-${task.id}`,
                name: task.subject,
                type: 'clawteam',
                status: task.status === 'completed' ? 'complete' : 
                       task.lockedBy ? 'running' : 'queued',
                startedAt: startTime ? startTime.toLocaleTimeString() : '-',
                duration,
                team: task.team || team,
                priority: task.priority || 'medium'
              });
            }
          } catch (e) {}
        }
      } catch (e) {}
    }
    return agents;
  } catch (e) {
    return [];
  }
}

function getAntfarmWorkflows(): Agent[] {
  try {
    const antfarmDir = join(process.env.HOME || '/Users/penny', '.antfarm/workflows');
    if (!existsSync(antfarmDir)) return [];
    
    const workflows = execSync(`ls "${antfarmDir}" 2>/dev/null`, { encoding: 'utf8' }).trim().split('\n');
    const agents: Agent[] = [];
    
    for (const workflow of workflows) {
      if (!workflow) continue;
      agents.push({
        id: `antfarm-${workflow}`,
        name: `Antfarm: ${workflow}`,
        status: 'complete',
        startedAt: '-',
        duration: '-',
        type: 'workflow'
      });
    }
    return agents;
  } catch (e) {
    return [];
  }
}

export function getAgents(): Agent[] {
  // Get all sources of agents
  const tracked = getTrackedAgents();
  const clawteam = getClawteamAgents();
  const antfarm = getAntfarmWorkflows();
  
  // Combine all agents, tracked first (most current), then clawteam, then antfarm
  const all = [...tracked, ...clawteam, ...antfarm];
  
  // If no real agents, return demo data
  if (all.length === 0) {
    return [
      { id: 'demo-1', name: 'sync-memory', status: 'running', startedAt: new Date().toLocaleTimeString(), duration: '00:01', type: 'demo' },
      { id: 'demo-2', name: 'research-trends', status: 'running', startedAt: new Date().toLocaleTimeString(), duration: '00:01', type: 'demo' },
      { id: 'demo-3', name: 'backup-vault', status: 'queued', startedAt: '-', duration: '00:00', type: 'demo' },
      { id: 'demo-4', name: 'sync-github', status: 'complete', startedAt: '11:00', duration: '00:15', type: 'demo' },
      { id: 'demo-5', name: 'daily-report', status: 'complete', startedAt: '10:30', duration: '00:08', type: 'demo' },
      { id: 'demo-6', name: 'post-community', status: 'complete', startedAt: '09:15', duration: '00:05', type: 'demo' },
    ];
  }
  
  return all;
}

export function getAgentStats(): AgentStats {
  const agents = getAgents();
  const running = agents.filter(a => a.status === 'running').length;
  const queued = agents.filter(a => a.status === 'queued').length;
  const complete = agents.filter(a => a.status === 'complete').length;
  const failed = agents.filter(a => a.status === 'failed').length;
  
  return {
    active: running + queued,
    total24h: agents.length,
    successRate: Math.round((complete / (complete + failed || 1)) * 100) || 100,
    avgRuntime: '00:21'
  };
}
