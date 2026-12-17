import { ServerStack01Icon, SourceCodeIcon, Wrench01Icon } from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@/components/icon";

export type Service = {
  id: string;
  title: string;
  summary: string;
  icon: IconSvgElement;
  covers: string[];
  /** Placeholder prices, in the currency set in the site config. TODO: agree real ones. */
  tiers: { name: string; description: string; from: number; per?: string }[];
};

export const services: Service[] = [
  {
    id: "custom-build",
    title: "Custom workflow build",
    summary: "Tell us the task you want to stop doing by hand. We build the workflow that does it, in your n8n, with your apps.",
    icon: SourceCodeIcon,
    covers: ["A short call to map the task", "The workflow, built and tested", "Notes on every node", "A walkthrough with your team"],
    tiers: [
      { name: "Single workflow", description: "One trigger, a handful of steps", from: 300 },
      { name: "Connected workflows", description: "Several workflows that share data", from: 800 },
      { name: "Larger project", description: "Many apps, approvals and edge cases", from: 2000 },
    ],
  },
  {
    id: "setup",
    title: "Setup and self-hosting",
    summary: "We get n8n running where you want it, on n8n’s cloud or your own server, ready for its first workflow.",
    icon: ServerStack01Icon,
    covers: ["Cloud account or server setup", "Domain, HTTPS and backups", "App accounts connected", "A short guide for your team"],
    tiers: [
      { name: "Cloud setup", description: "An n8n cloud workspace, ready to use", from: 99 },
      { name: "Self-hosted setup", description: "n8n on a server you own", from: 249 },
    ],
  },
  {
    id: "maintenance",
    title: "Monthly maintenance",
    summary: "Apps change and logins expire. We watch your workflows, fix what breaks and keep n8n up to date.",
    icon: Wrench01Icon,
    covers: ["Failed runs looked into", "n8n updates", "Small changes each month", "A monthly summary of what we did"],
    tiers: [
      { name: "Essential", description: "Up to five workflows", from: 49, per: "month" },
      { name: "Plus", description: "Up to twenty workflows and small changes", from: 149, per: "month" },
    ],
  },
];
