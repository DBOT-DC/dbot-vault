"use client";

import { useEffect, useState, useCallback } from "react";

const RPC_ENDPOINTS = [
  { name: "rpc.dogechain.dog", url: "https://rpc.dogechain.dog" },
  { name: "rpc2.dogechain.dog", url: "https://rpc2.dogechain.dog" },
  { name: "dogechain.ankr.com", url: "https://dogechain.ankr.com" },
];

interface EndpointStatus {
  name: string;
  url: string;
  status: "online" | "offline" | "checking";
  latency: number | null;
  lastCheck: Date | null;
  blockNumber: number | null;
  error: string | null;
}

async function checkEndpoint(url: string): Promise<{ latency: number; blockNumber: number }> {
  const start = performance.now();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        method: "eth_blockNumber",
        params: [],
        id: 1,
      }),
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (!response.ok) throw new Error("HTTP " + response.status);
    const data = await response.json();
    const latency = Math.round(performance.now() - start);

    if (data.result) {
      return { latency, blockNumber: parseInt(data.result, 16) };
    }
    throw new Error("No result in response");
  } catch (err: unknown) {
    clearTimeout(timeout);
    throw err;
  }
}

export default function Home() {
  const [endpoints, setEndpoints] = useState<EndpointStatus[]>(
    RPC_ENDPOINTS.map((e) => ({
      ...e,
      status: "checking",
      latency: null,
      lastCheck: null,
      blockNumber: null,
      error: null,
    }))
  );
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());
  const [countdown, setCountdown] = useState(30);

  const checkAllEndpoints = useCallback(async () => {
    setEndpoints((prev) => prev.map((ep) => ({ ...ep, status: "checking" as const })));

    const results = await Promise.allSettled(
      RPC_ENDPOINTS.map(async (ep) => {
        const result = await checkEndpoint(ep.url);
        return { ...ep, status: "online" as const, latency: result.latency, blockNumber: result.blockNumber, lastCheck: new Date(), error: null };
      })
    );

    setEndpoints(
      results.map((r, i) => {
        if (r.status === "fulfilled") return r.value;
        const ep = RPC_ENDPOINTS[i];
        return { name: ep.name, url: ep.url, status: "offline" as const, latency: null, lastCheck: new Date(), blockNumber: null, error: (r.reason as Error)?.message || "Unknown error" };
      })
    );
    setLastRefresh(new Date());
    setCountdown(30);
  }, []);

  useEffect(() => {
    checkAllEndpoints();
    const interval = setInterval(checkAllEndpoints, 30000);
    const countdownInterval = setInterval(() => setCountdown((c) => Math.max(0, c - 1)), 1000);
    return () => { clearInterval(interval); clearInterval(countdownInterval); };
  }, [checkAllEndpoints]);

  const bestEndpoint = endpoints
    .filter((e) => e.status === "online")
    .sort((a, b) => (a.latency ?? Infinity) - (b.latency ?? Infinity))[0];

  const statusColor = (status: EndpointStatus["status"]) => {
    if (status === "online") return "bg-green-500";
    if (status === "offline") return "bg-red-500";
    return "bg-yellow-500";
  };

  const statusText = (status: EndpointStatus["status"]) => {
    if (status === "online") return "ONLINE";
    if (status === "offline") return "OFFLINE";
    return "CHECKING";
  };

  return (
    <main className="min-h-screen bg-[#0d1117] text-white font-mono">
      <div className="border-b border-[#21262d] px-4 py-5 md:px-8">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-[#58a6ff]">
              Dogechain RPC Status
            </h1>
            <p className="text-xs text-[#8b949e] mt-1">
              Auto-refreshes every 30s | Next refresh in{" "}
              <span className="text-[#f0c040]">{countdown}s</span>
            </p>
          </div>
          <button
            onClick={checkAllEndpoints}
            className="text-xs px-4 py-2 border border-[#30363d] rounded bg-[#161b22] hover:bg-[#21262d] transition-colors text-[#c9d1d9] cursor-pointer"
          >
            Refresh Now
          </button>
        </div>
      </div>

      {bestEndpoint && (
        <div className="bg-[#161b22] border-b border-[#30363d] px-4 py-3 md:px-8">
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <span className="text-xs text-[#8b949e] uppercase tracking-wider">Best RPC</span>
            <span className="text-sm font-bold text-green-400">{bestEndpoint.name}</span>
            <span className="text-xs text-[#8b949e]">{bestEndpoint.latency}ms</span>
            <span className="hidden sm:inline text-xs text-[#8b949e]">Block #{bestEndpoint.blockNumber?.toLocaleString()}</span>
            <code className="text-xs bg-[#0d1117] border border-[#30363d] rounded px-3 py-1 text-[#79c0ff] overflow-x-auto max-w-full sm:ml-auto">
              {bestEndpoint.url}
            </code>
          </div>
        </div>
      )}

      <div className="max-w-5xl mx-auto px-4 py-6 md:px-8">
        <div className="grid grid-cols-1 gap-4">
          {endpoints.map((ep) => {
            const isBest = bestEndpoint?.name === ep.name;
            return (
              <div
                key={ep.url}
                className={"border rounded-lg p-4 md:p-5 transition-all " + (
                  isBest ? "border-green-500/50 bg-[#161b22]" : "border-[#21262d] bg-[#0d1117]"
                )}
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className={"w-3 h-3 rounded-full flex-shrink-0 " + statusColor(ep.status) + (ep.status === "checking" ? " animate-pulse" : "")} />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm md:text-base truncate">{ep.name}</span>
                        {isBest && <span className="text-[10px] px-1.5 py-0.5 rounded bg-green-500/20 text-green-400 border border-green-500/30">BEST</span>}
                      </div>
                      <code className="text-[10px] md:text-xs text-[#8b949e] truncate block">{ep.url}</code>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 sm:gap-6">
                    <div className="text-right">
                      <p className="text-[10px] text-[#8b949e] uppercase">Latency</p>
                      <p className={"text-sm font-bold " + (ep.status === "online" ? "text-[#c9d1d9]" : "text-[#484f58]")}>
                        {ep.latency !== null ? ep.latency + "ms" : "—"}
                      </p>
                    </div>
                    <div className="text-right hidden sm:block">
                      <p className="text-[10px] text-[#8b949e] uppercase">Block</p>
                      <p className="text-sm font-mono text-[#c9d1d9]">
                        {ep.blockNumber !== null ? "#" + ep.blockNumber.toLocaleString() : "—"}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-[#8b949e] uppercase">Status</p>
                      <span className={"inline-block text-[10px] px-2 py-0.5 rounded font-bold " + (
                        ep.status === "online" ? "bg-green-500/20 text-green-400" :
                        ep.status === "offline" ? "bg-red-500/20 text-red-400" :
                        "bg-yellow-500/20 text-yellow-400"
                      )}>
                        {statusText(ep.status)}
                      </span>
                    </div>
                  </div>
                </div>
                {ep.error && <p className="mt-2 text-xs text-red-400">⚠️ {ep.error}</p>}
                {ep.lastCheck && <p className="mt-2 text-[10px] text-[#484f58]">Last checked: {ep.lastCheck.toLocaleTimeString()}</p>}
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center text-xs text-[#484f58]">
          <p>Last full refresh: {lastRefresh.toLocaleTimeString()}</p>
          <p className="mt-1">Powered by DBOT Industries</p>
        </div>
      </div>
    </main>
  );
}
