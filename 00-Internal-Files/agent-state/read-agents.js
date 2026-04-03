#!/usr/bin/env node
/**
 * DBOT Agent State Reader
 * Reads agent status from multiple sources and aggregates
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const STATE_FILE = path.join(__dirname, 'agent-state.json');

function getClawteamAgents() {
  try {
    const clawteamDir = path.join(process.env.HOME, '.clawteam/tasks');
    if (!fs.existsSync(clawteamDir)) return [];
    
    const teams = fs.readdirSync(clawteamDir);
    const agents = [];
    
    for (const team of teams) {
      const teamPath = path.join(clawteamDir, team);
      if (!fs.statSync(teamPath).isDirectory()) continue;
      
      const tasks = fs.readdirSync(teamPath).filter(f => f.endsWith('.json'));
      for (const taskFile of tasks) {
        try {
          const task = JSON.parse(fs.readFileSync(path.join(teamPath, taskFile), 'utf8'));
          if (task.subject) {
            agents.push({
              id: `${team}-${task.id}`,
              name: task.subject,
              type: 'clawteam',
              status: task.status === 'completed' ? 'complete' : 
                     task.lockedBy ? 'running' : 'queued',
              team,
              startedAt: task.startedAt || task.createdAt,
              priority: task.priority || 'medium'
            });
          }
        } catch (e) {}
      }
    }
    return agents;
  } catch (e) {
    console.error('Error reading clawteam:', e.message);
    return [];
  }
}

function getOpenClawSessions() {
  try {
    // Check if there are recent OpenClaw sessions
    const sessionsDir = path.join(process.env.HOME, '.openclaw/sessions');
    if (!fs.existsSync(sessionsDir)) return [];
    
    const sessions = fs.readdirSync(sessionsDir).filter(f => f.endsWith('.json'));
    const agents = [];
    const now = Date.now();
    
    for (const sessionFile of sessions) {
      try {
        const session = JSON.parse(fs.readFileSync(path.join(sessionsDir, sessionFile), 'utf8'));
        // Check if session is recent (last 30 minutes)
        if (session.lastActivity && (now - session.lastActivity) < 30 * 60 * 1000) {
          agents.push({
            id: `oc-${sessionFile.replace('.json', '')}`,
            name: session.name || 'OpenClaw Session',
            type: 'openclaw',
            status: 'running',
            startedAt: new Date(session.lastActivity - 3600000).toISOString(), // Approximate
          });
        }
      } catch (e) {}
    }
    return agents;
  } catch (e) {
    return [];
  }
}

function getAntfarmWorkflows() {
  try {
    const antfarmDir = path.join(process.env.HOME, '.antfarm/workflows');
    if (!fs.existsSync(antfarmDir)) return [];
    
    const workflows = fs.readdirSync(antfarmDir).filter(f => {
      return fs.statSync(path.join(antfarmDir, f)).isDirectory();
    });
    
    const agents = [];
    for (const workflow of workflows) {
      agents.push({
        id: `antfarm-${workflow}`,
        name: `Antfarm: ${workflow}`,
        type: 'antfarm',
        status: 'idle',
        workflow,
        trigger: 'scheduled'
      });
    }
    return agents;
  } catch (e) {
    return [];
  }
}

function aggregateState() {
  const clawteam = getClawteamAgents();
  const openclaw = getOpenClawSessions();
  const antfarm = getAntfarmWorkflows();
  
  const allAgents = [...clawteam, ...openclaw, ...antfarm];
  
  const summary = {
    total: allAgents.length,
    running: allAgents.filter(a => a.status === 'running').length,
    queued: allAgents.filter(a => a.status === 'queued').length,
    complete: allAgents.filter(a => a.status === 'complete').length,
    failed: allAgents.filter(a => a.status === 'failed').length
  };
  
  return {
    lastUpdated: new Date().toISOString(),
    agents: allAgents,
    summary,
    sources: {
      clawteam: clawteam.length,
      openclaw: openclaw.length,
      antfarm: antfarm.length
    }
  };
}

// Main
const state = aggregateState();
console.log(JSON.stringify(state, null, 2));
