import type { ReactNode } from "react";

const iconServer = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="3" width="20" height="7" rx="1.5" />
    <rect x="2" y="14" width="20" height="7" rx="1.5" />
    <line x1="6" y1="6.5" x2="6.01" y2="6.5" />
    <line x1="6" y1="17.5" x2="6.01" y2="17.5" />
  </svg>
);

const iconNetwork = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
    <line x1="1" y1="10" x2="23" y2="10" />
    <circle cx="12" cy="15" r="1" />
  </svg>
);

const iconShield = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const iconContainers = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

const iconCode = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const iconChart = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
    <line x1="2" y1="20" x2="22" y2="20" />
  </svg>
);

export const SKILL_META: Array<{ icon: ReactNode; tags: string[] }> = [
  { icon: iconServer, tags: ["Proxmox VE", "LXC", "KVM", "Linux", "Debian"] },
  { icon: iconNetwork, tags: ["DNS", "DHCP", "Tailscale", "WireGuard", "CCNA"] },
  { icon: iconShield, tags: ["SSH keys", "Firewalls", "Hardening", "Security+"] },
  {
    icon: iconContainers,
    tags: ["Docker", "Compose", "Nginx Proxy Manager", "Uptime Kuma", "Portainer"],
  },
  { icon: iconCode, tags: ["TypeScript", "React", "Python", "Node.js", "C/C++", "Java"] },
  { icon: iconChart, tags: ["SQL", "Excel", "Credit risk", "KYC / AML", "Bloomberg"] },
];
