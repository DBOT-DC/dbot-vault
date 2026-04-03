"use client";

import { services, incidents, generateResponseTimeData } from "@/lib/mock-data";
import { Activity, AlertTriangle, CheckCircle2, XCircle, Clock, Server, TrendingUp } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

const statusConfig = {
  up: { color: "text-status-up", bg: "bg-status-up/10", border: "border-status-up/20", pulse: "pulse-up", label: "Operational" },
  degraded: { color: "text-status-degraded", bg: "bg-status-degraded/10", border: "border-status-degraded/20", pulse: "pulse-degraded", label: "Degraded" },
  down: { color: "text-status-down", bg: "bg-status-down/10", border: "border-status-down/20", pulse: "pulse-down", label: "Down" },
};

const incidentIcons = { outage: XCircle, degraded: AlertTriangle, recovery: CheckCircle2 };
const incidentColors = { outage: "text-status-down", degraded: "text-status-degraded", recovery: "text-status-up" };

function timeAgo(ts: string) {
  const mins = Math.round((Date.now() - new Date(ts).getTime()) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  return `${Math.round(mins / 60)}h ago`;
}

function ResponseChart({ serviceId }: { serviceId: string }) {
  const data = generateResponseTimeData(serviceId);
  const max = Math.max(...data, 1);
  const bars = data.map((v, i) => ({
    h: `${(v / max) * 100}%`,
    label: `${i}:00`,
    value: `${v}ms`,
  }));
  return (
    <div className="flex items-end gap-[2px] h-16 mt-3" role="img" aria-label="24h response time chart">
      {bars.map((b, i) => (
        <div key={i} className="flex-1 flex flex-col items-center group" title={`${b.label}: ${b.value}`}>
          <div className="w-full rounded-t bg-foreground/20 hover:bg-foreground/40 transition-colors" style={{ height: b.h }} />
        </div>
      ))}
    </div>
  );
}

export default function Dashboard() {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const [autoRefresh, setAutoRefresh] = useState(true);

  const up = services.filter(s => s.status === "up").length;
  const total = services.length;
  const overall = up === total ? "up" : up >= total - 1 ? "degraded" : "down";
  const overallCfg = statusConfig[overall];

  const refresh = useCallback(() => {
    setLastRefresh(new Date());
  }, []);

  useEffect(() => {
    if (!autoRefresh) return;
    const interval = setInterval(refresh, 30000);
    return () => clearInterval(interval);
  }, [autoRefresh, refresh]);

  const selected = selectedService ? services.find(s => s.id === selectedService) : null;
  const svcIncidents = selected
    ? incidents.filter(i => i.serviceId === selected.id)
    : incidents;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/80 backdrop-blur-sm z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Activity className="w-6 h-6 text-foreground" />
            <h1 className="text-lg sm:text-xl font-bold">DBOT Monitor</h1>
          </div>
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="flex items-center gap-2 text-sm">
              <div className={`w-2.5 h-2.5 rounded-full bg-${overall === "up" ? "status-up" : overall === "degraded" ? "status-degraded" : "status-down"} ${overallCfg.pulse}`} />
              <span className="hidden sm:inline text-muted-foreground">
                {up}/{total} operational
              </span>
            </div>
            <div className="text-xs text-muted-foreground hidden sm:block">
              Updated {timeAgo(lastRefresh.toISOString())}
            </div>
            <button
              onClick={() => setAutoRefresh(!autoRefresh)}
              className="text-xs px-2 py-1 rounded border border-border hover:bg-muted transition-colors"
              aria-label={autoRefresh ? "Pause auto-refresh" : "Resume auto-refresh"}
            >
              {autoRefresh ? "⏸" : "▶"} 30s
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Overall Status */}
        <section className={`rounded-xl border ${overallCfg.border} ${overallCfg.bg} p-4 sm:p-6`} aria-label="Overall system status">
          <div className="flex items-center gap-3 mb-2">
            {overall === "up" ? <CheckCircle2 className="w-6 h-6 text-status-up" /> :
             overall === "degraded" ? <AlertTriangle className="w-6 h-6 text-status-degraded" /> :
             <XCircle className="w-6 h-6 text-status-down" />}
            <h2 className="text-lg font-semibold">
              {overall === "up" ? "All Systems Operational" : overall === "degraded" ? "Partial Degradation" : "Major Outage"}
            </h2>
          </div>
          <p className="text-sm text-muted-foreground">
            {overall === "up" ? "All monitored services are running normally." :
             `${services.filter(s => s.status !== "up").length} service(s) experiencing issues.`}
          </p>
        </section>

        {/* Service Grid */}
        <section aria-label="Service status grid">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Services</h2>
            {selected && (
              <button onClick={() => setSelectedService(null)} className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                Show all
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {(selected ? [selected] : services).map(service => {
              const cfg = statusConfig[service.status];
              return (
                <button
                  key={service.id}
                  onClick={() => setSelectedService(selectedService === service.id ? null : service.id)}
                  className={`text-left rounded-xl border ${cfg.border} bg-card p-4 hover:bg-muted/50 transition-all focus:outline-none focus:ring-2 focus:ring-foreground/20`}
                  aria-label={`${service.name}: ${cfg.label}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className={`w-2.5 h-2.5 rounded-full bg-${service.status === "up" ? "status-up" : service.status === "degraded" ? "status-degraded" : "status-down"} ${cfg.pulse}`} />
                      <Server className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium text-sm">{service.name}</span>
                    </div>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.color}`}>
                      {cfg.label}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground">
                    <div>
                      <span className="block text-foreground font-medium">{service.uptime}%</span>
                      Uptime
                    </div>
                    <div>
                      <span className="block text-foreground font-medium">
                        {service.responseTime > 0 ? `${service.responseTime}ms` : "—"}
                      </span>
                      Response
                    </div>
                    <div>
                      <span className="block text-foreground font-medium">{service.incidents}</span>
                      Incidents
                    </div>
                  </div>
                  <div className="mt-2 text-xs text-muted-foreground/60">{service.url}</div>
                  {selectedService === service.id && <ResponseChart serviceId={service.id} />}
                </button>
              );
            })}
          </div>
        </section>

        {/* Incident Timeline */}
        <section aria-label="Recent incidents">
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
            Recent Incidents {selected && <span className="text-foreground/50">— {selected.name}</span>}
          </h2>
          <div className="space-y-2">
            {svcIncidents.length === 0 && (
              <p className="text-sm text-muted-foreground py-4 text-center">No recent incidents 🎉</p>
            )}
            {svcIncidents.map(inc => {
              const Icon = incidentIcons[inc.type];
              return (
                <div key={inc.id} className="flex items-start gap-3 rounded-lg border border-border bg-card/50 p-3">
                  <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${incidentColors[inc.type]}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{inc.serviceName}</span>
                      <span className="text-xs px-1.5 py-0.5 rounded bg-muted text-muted-foreground capitalize">{inc.type}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">{inc.message}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                    <Clock className="w-3 h-3" />
                    {timeAgo(inc.timestamp)}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Summary Stats */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3" aria-label="Summary statistics">
          {[
            { label: "Total Services", value: total, icon: Server },
            { label: "Avg Uptime", value: `${(services.reduce((a, s) => a + s.uptime, 0) / total).toFixed(2)}%`, icon: TrendingUp },
            { label: "Active Incidents", value: services.reduce((a, s) => a + s.incidents, 0), icon: AlertTriangle },
            { label: "Avg Response", value: `${Math.round(services.filter(s => s.responseTime > 0).reduce((a, s) => a + s.responseTime, 0) / services.filter(s => s.responseTime > 0).length)}ms`, icon: Clock },
          ].map(stat => (
            <div key={stat.label} className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-1">
                <stat.icon className="w-3.5 h-3.5" />
                <span className="text-xs">{stat.label}</span>
              </div>
              <span className="text-lg font-bold">{stat.value}</span>
            </div>
          ))}
        </section>
      </main>

      <footer className="border-t border-border mt-8 py-4 text-center text-xs text-muted-foreground">
        DBOT Industries — Monitor Dashboard • Powered by Paperclip
      </footer>
    </div>
  );
}
