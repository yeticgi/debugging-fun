export interface MachineInfo {
  operatingSystem: { platform: string; name: string; version: string; release: string; architecture: string };
  runtime: { node: string; v8: string };
  cpu: { model: string; logicalCores: number };
  memory: { totalBytes: number; freeBytes: number };
  uptimeSeconds: number;
  shell: string;
  terminal: boolean;
}
export declare function getMachineInfo(): MachineInfo;
export declare function formatMachineInfo(info?: MachineInfo): string;
