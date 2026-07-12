import os from "node:os";
import process from "node:process";

function bytes(value) {
  const units = ["B", "KB", "MB", "GB", "TB"];
  let size = value;
  let unit = 0;
  while (size >= 1024 && unit < units.length - 1) { size /= 1024; unit += 1; }
  return `${size.toFixed(unit < 2 ? 0 : 1)} ${units[unit]}`;
}

function duration(seconds) {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return [days && `${days}d`, hours && `${hours}h`, `${minutes}m`].filter(Boolean).join(" ");
}

function safely(read, fallback) {
  try { return read(); } catch { return fallback; }
}

/** Return non-sensitive, support-friendly machine information. */
export function getMachineInfo() {
  const cpus = safely(() => os.cpus(), []);
  return {
    operatingSystem: {
      platform: os.platform(),
      name: safely(() => os.type(), "unknown"),
      version: safely(() => os.version(), "unknown"),
      release: safely(() => os.release(), "unknown"),
      architecture: os.arch()
    },
    runtime: { node: process.version, v8: process.versions.v8 },
    cpu: { model: cpus[0]?.model.trim() ?? "unknown", logicalCores: cpus.length },
    memory: {
      totalBytes: safely(() => os.totalmem(), 0),
      freeBytes: safely(() => os.freemem(), 0)
    },
    uptimeSeconds: Math.floor(safely(() => os.uptime(), 0)),
    shell: process.env.SHELL?.split("/").pop() ?? "unknown",
    terminal: Boolean(process.stdout.isTTY)
  };
}

export function formatMachineInfo(info = getMachineInfo()) {
  const rows = [
    ["OS", `${info.operatingSystem.platform} ${info.operatingSystem.release} (${info.operatingSystem.architecture})`],
    ["Node.js", info.runtime.node], ["V8", info.runtime.v8],
    ["CPU", `${info.cpu.model} (${info.cpu.logicalCores} logical cores)`],
    ["Memory", `${bytes(info.memory.freeBytes)} free / ${bytes(info.memory.totalBytes)} total`],
    ["Uptime", duration(info.uptimeSeconds)], ["Shell", info.shell],
    ["Interactive terminal", info.terminal ? "yes" : "no"]
  ];
  const width = Math.max(...rows.map(([key]) => key.length));
  return [`debugging.fun machine report`, ...rows.map(([key, value]) => `${key.padEnd(width)}  ${value}`)].join("\n");
}
