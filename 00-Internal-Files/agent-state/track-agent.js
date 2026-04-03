#!/usr/bin/env node
/**
 * DBOT Agent Tracker - Track OpenClaw agent sessions
 * 
 * Usage:
 *   track-agent.js start <name> <type> [team]
 *   track-agent.js complete <id>
 *   track-agent.js fail <id>
 *   track-agent.js status
 */

const fs = require('fs');
const path = require('path');

const STATE_FILE = path.join(__dirname, 'active-agents.json');

function readState() {
  try {
    return JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
  } catch (e) {
    return { agents: [], lastUpdated: new Date().toISOString() };
  }
}

function writeState(state) {
  state.lastUpdated = new Date().toISOString();
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
}

function generateId() {
  return 'agent-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
}

function start(name, type, team = 'openclaw') {
  const state = readState();
  const agent = {
    id: generateId(),
    name,
    type,
    team,
    status: 'running',
    startedAt: new Date().toISOString(),
    startedAtLocal: new Date().toLocaleTimeString(),
    duration: '00:00',
    pid: process.pid
  };
  state.agents.push(agent);
  writeState(state);
  console.log(JSON.stringify({ success: true, agent }));
}

function complete(id) {
  const state = readState();
  const agent = state.agents.find(a => a.id === id);
  if (agent) {
    agent.status = 'complete';
    agent.completedAt = new Date().toISOString();
    agent.duration = formatDuration(agent.startedAt);
    writeState(state);
    console.log(JSON.stringify({ success: true, agent }));
  } else {
    console.log(JSON.stringify({ success: false, error: 'Agent not found' }));
  }
}

function fail(id, error = 'Unknown error') {
  const state = readState();
  const agent = state.agents.find(a => a.id === id);
  if (agent) {
    agent.status = 'failed';
    agent.error = error;
    agent.completedAt = new Date().toISOString();
    agent.duration = formatDuration(agent.startedAt);
    writeState(state);
    console.log(JSON.stringify({ success: true, agent }));
  } else {
    console.log(JSON.stringify({ success: false, error: 'Agent not found' }));
  }
}

function formatDuration(startedAt) {
  const start = new Date(startedAt).getTime();
  const diff = Date.now() - start;
  const mins = Math.floor(diff / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function status() {
  const state = readState();
  console.log(JSON.stringify(state, null, 2));
}

function clean() {
  // Remove agents that have been complete for more than 1 hour
  const state = readState();
  const oneHourAgo = Date.now() - (60 * 60 * 1000);
  state.agents = state.agents.filter(a => {
    if (a.status === 'complete' && a.completedAt) {
      return new Date(a.completedAt).getTime() > oneHourAgo;
    }
    return true;
  });
  writeState(state);
  console.log(JSON.stringify({ success: true, remaining: state.agents.length }));
}

// Main
const [,, cmd, ...args] = process.argv;

switch (cmd) {
  case 'start':
    start(args[0] || 'Unnamed Agent', args[1] || 'task', args[2]);
    break;
  case 'complete':
    complete(args[0]);
    break;
  case 'fail':
    fail(args[0], args[1]);
    break;
  case 'status':
    status();
    break;
  case 'clean':
    clean();
    break;
  default:
    console.log('Usage:');
    console.log('  track-agent.js start <name> <type> [team]');
    console.log('  track-agent.js complete <id>');
    console.log('  track-agent.js fail <id> [error]');
    console.log('  track-agent.js status');
    console.log('  track-agent.js clean');
}
