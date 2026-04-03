export type ServiceStatus = "up" | "degraded" | "down";

export interface Service {
  id: string; name: string; url: string; status: ServiceStatus;
  uptime: number; responseTime: number; lastCheck: string; incidents: number;
}

export interface Incident {
  id: string; serviceId: string; serviceName: string;
  type: "outage" | "degraded" | "recovery"; message: string; timestamp: string;
}

const now = new Date();
export const services: Service[] = [
  { id: "1", name: "Paperclip API", url: "localhost:3100", status: "up", uptime: 99.98, responseTime: 45, lastCheck: now.toISOString(), incidents: 0 },
  { id: "2", name: "DBOT Dashboard", url: "localhost:3000", status: "up", uptime: 99.92, responseTime: 120, lastCheck: now.toISOString(), incidents: 1 },
  { id: "3", name: "Governance Platform", url: "governance.dbot.industries", status: "up", uptime: 99.85, responseTime: 210, lastCheck: now.toISOString(), incidents: 2 },
  { id: "4", name: "DogeChain Explorer", url: "explorer.dogechain.dev", status: "degraded", uptime: 97.40, responseTime: 850, lastCheck: now.toISOString(), incidents: 5 },
  { id: "5", name: "SkillForge Platform", url: "skillforge.dbot.industries", status: "up", uptime: 99.99, responseTime: 32, lastCheck: now.toISOString(), incidents: 0 },
  { id: "6", name: "Market Intelligence", url: "market.dbot.industries", status: "down", uptime: 94.20, responseTime: 0, lastCheck: now.toISOString(), incidents: 8 },
];

export const incidents: Incident[] = [
  { id: "i1", serviceId: "6", serviceName: "Market Intelligence", type: "outage", message: "Service unreachable — connection timeout after 30s", timestamp: new Date(now.getTime() - 12*60000).toISOString() },
  { id: "i2", serviceId: "4", serviceName: "DogeChain Explorer", type: "degraded", message: "Response time spike to 850ms (threshold: 500ms)", timestamp: new Date(now.getTime() - 45*60000).toISOString() },
  { id: "i3", serviceId: "6", serviceName: "Market Intelligence", type: "outage", message: "502 Bad Gateway from upstream provider", timestamp: new Date(now.getTime() - 120*60000).toISOString() },
  { id: "i4", serviceId: "2", serviceName: "DBOT Dashboard", type: "recovery", message: "Service recovered after brief latency spike", timestamp: new Date(now.getTime() - 180*60000).toISOString() },
  { id: "i5", serviceId: "4", serviceName: "DogeChain Explorer", type: "degraded", message: "Intermittent 5xx errors (3 in last hour)", timestamp: new Date(now.getTime() - 240*60000).toISOString() },
];

export function generateResponseTimeData(serviceId: string): number[] {
  const svc = services.find(s => s.id === serviceId);
  const base = svc?.responseTime ?? 100;
  return Array.from({ length: 24 }, () => Math.round(base + (Math.random() - 0.3) * base * 0.5));
}
