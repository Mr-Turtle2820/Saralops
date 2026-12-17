import {
  AiBrain01Icon,
  Calendar03Icon,
  CloudIcon,
  CreditCardIcon,
  DatabaseIcon,
  InputTextIcon,
  Mail01Icon,
  Message01Icon,
  RssIcon,
  SheetIcon,
  TaskDone01Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";
import type { IconSvgElement } from "@/components/icon";
import type { Question } from "./site";

/** Generic app types with generic icons: no trademarked names or logos. */
export const integrationIcons = {
  Email: Mail01Icon,
  Spreadsheet: SheetIcon,
  "Team chat": Message01Icon,
  Calendar: Calendar03Icon,
  CRM: UserGroupIcon,
  Forms: InputTextIcon,
  Payments: CreditCardIcon,
  Database: DatabaseIcon,
  "Cloud storage": CloudIcon,
  "Task manager": TaskDone01Icon,
  "AI model": AiBrain01Icon,
  RSS: RssIcon,
} satisfies Record<string, IconSvgElement>;

export type Integration = keyof typeof integrationIcons;
export const integrations = Object.keys(integrationIcons) as Integration[];

export const categories = ["Finance", "Sales", "Operations", "Content", "Support"] as const;
export const difficulties = ["Beginner", "Intermediate", "Advanced"] as const;

export const buildQualities = {
  errorHandling: "Error handling",
  retries: "Retries",
  rateLimits: "Rate-limit aware",
  idempotent: "Idempotent",
  securedWebhook: "Secured webhook",
  logging: "Logging",
};
export type BuildQuality = keyof typeof buildQualities;

export type Workflow = {
  slug: string;
  title: string;
  pitch: string;
  category: (typeof categories)[number];
  integrations: Integration[];
  difficulty: (typeof difficulties)[number];
  setupMinutes: number;
  n8nVersion: string;
  hosting: ("Cloud" | "Self-hosted")[];
  /** "What it does", one line per step. */
  does: string[];
  /** "Who it is for": three short situations. */
  useCases: string[];
  /** Accounts and API keys to have ready. */
  prerequisites: string[];
  /** What the buyer pays other companies to run it. */
  thirdPartyCosts: string;
  /** Placeholder price for our done-for-you setup, in the site currency. */
  setupAddonPrice: number;
  /** "What you get". The support period is added from the site config. */
  includes: string[];
  faq: Question[];
  /**
   * The n8n export in src/content/workflows, straight from n8n's Download. The canvas is drawn from it at build time, and
   * only names, types, positions and connections leave that file. While it is null, the page shows no canvas.
   */
  n8nExport: string | null;
  /** What this build really has. Only these show under the canvas, so list one only if it is true of the export. */
  builtProperly: BuildQuality[];
  /** ISO date, used by "Newest". */
  publishedAt: string;
  /** Sort weight for "Popular". Set by hand until there are real sales, and never shown. */
  popularity: number;
} & ({ isFree: true; price: 0 } | { isFree: false; price: number });

const includes = ["Workflow .json file", "Setup guide", "Video walkthrough"];

const faq: Question[] = [
  {
    question: "What do I need before I start?",
    answer: "A running n8n instance, in the cloud or self-hosted, and the accounts listed under Before you buy.",
  },
  {
    question: "Can I change it after importing?",
    answer: "Yes. It opens in your n8n editor like any workflow you built yourself, and the notes on each node explain what it does.",
  },
];

/** Placeholder catalog. To add a workflow, add one entry here: every page reads from this list. */
export const workflows: Workflow[] = [
  {
    slug: "invoice-emails-to-spreadsheet",
    title: "Invoice emails to a spreadsheet",
    pitch: "Reads invoices as they land in your inbox and files the details as rows.",
    price: 49,
    isFree: false,
    category: "Finance",
    integrations: ["Email", "AI model", "Spreadsheet", "Team chat"],
    difficulty: "Intermediate",
    setupMinutes: 30,
    n8nVersion: "1.0 or later",
    hosting: ["Cloud", "Self-hosted"],
    does: [
      "Watches an inbox for new messages with attachments",
      "Skips anything that isn’t an invoice",
      "Reads the supplier, amount and due date",
      "Adds a row to your spreadsheet and tells you when it’s done",
    ],
    useCases: [
      "Bookkeepers who retype supplier invoices every week",
      "Small teams whose invoices arrive in one shared inbox",
      "Founders who want a running list of what is due and when",
    ],
    prerequisites: [
      "An email inbox n8n can read",
      "A spreadsheet to write to",
      "An API key for the AI model you want to use",
      "A team chat workspace where you can add an app",
    ],
    thirdPartyCosts: "The AI model charges for each invoice it reads. You pay that provider directly, on your own account.",
    setupAddonPrice: 99,
    includes,
    faq,
    n8nExport: "invoice-emails-to-spreadsheet.json",
    builtProperly: ["errorHandling", "retries", "idempotent", "logging"],
    publishedAt: "2026-12-10",
    popularity: 80,
  },
  {
    slug: "form-lead-to-crm",
    title: "Form lead to CRM",
    pitch: "Turns each form submission into a CRM contact and pings your team.",
    price: 0,
    isFree: true,
    category: "Sales",
    integrations: ["Forms", "CRM", "Team chat"],
    difficulty: "Beginner",
    setupMinutes: 15,
    n8nVersion: "1.0 or later",
    hosting: ["Cloud", "Self-hosted"],
    does: ["Starts when someone submits your form", "Creates or updates the contact in your CRM", "Posts the lead to your team chat"],
    useCases: [
      "Sales teams copying form entries into a CRM by hand",
      "Agencies collecting leads from several landing pages",
      "Anyone who hears about new leads a day late",
    ],
    prerequisites: [
      "A form tool that can send submissions to n8n",
      "A CRM account with permission to create contacts",
      "A team chat workspace where you can add an app",
    ],
    thirdPartyCosts: "None beyond the plans you already pay for, as long as your CRM plan includes API access.",
    setupAddonPrice: 49,
    includes,
    faq,
    n8nExport: "form-lead-to-crm.json",
    builtProperly: ["errorHandling", "retries", "idempotent", "securedWebhook", "logging"],
    publishedAt: "2026-12-08",
    popularity: 95,
  },
  {
    slug: "failed-payment-chaser",
    title: "Failed payment chaser",
    pitch: "Follows up politely when a payment fails, and stops once it clears.",
    price: 49,
    isFree: false,
    category: "Finance",
    integrations: ["Payments", "Email"],
    difficulty: "Intermediate",
    setupMinutes: 40,
    n8nVersion: "1.0 or later",
    hosting: ["Cloud", "Self-hosted"],
    does: ["Listens for failed payments", "Waits, then checks whether the payment has cleared", "Sends a reminder only if it hasn’t"],
    useCases: [
      "Subscription businesses losing customers to expired cards",
      "Teams who chase failed payments by hand",
      "Founders who would rather not send the reminder themselves",
    ],
    prerequisites: [
      "A payments account that can send webhooks",
      "An API key for that payments account",
      "An email account to send the reminders from",
    ],
    thirdPartyCosts: "None beyond your payment and email accounts. Your email provider may limit how many messages you send.",
    setupAddonPrice: 99,
    includes,
    faq,
    n8nExport: "failed-payment-chaser.json",
    builtProperly: ["errorHandling", "retries", "securedWebhook", "logging"],
    publishedAt: "2026-12-05",
    popularity: 70,
  },
  {
    slug: "nightly-database-backup",
    title: "Nightly database backup",
    pitch: "Exports your database every night and stores the copy off-site.",
    price: 29,
    isFree: false,
    category: "Operations",
    integrations: ["Database", "Cloud storage"],
    difficulty: "Beginner",
    setupMinutes: 20,
    n8nVersion: "1.0 or later",
    hosting: ["Self-hosted"],
    does: ["Runs on a schedule you set", "Exports the database", "Uploads the file to cloud storage"],
    useCases: [
      "Small products without a dedicated operations person",
      "Agencies looking after client databases",
      "Anyone whose last backup was done by hand",
    ],
    prerequisites: [
      "A self-hosted n8n that can reach your database",
      "A database user with read access",
      "A cloud storage account and access key",
    ],
    thirdPartyCosts: "Your storage provider charges for the space the backups take up. You pay them directly.",
    setupAddonPrice: 49,
    includes,
    faq,
    n8nExport: "nightly-database-backup.json",
    builtProperly: ["errorHandling", "retries", "logging"],
    publishedAt: "2026-12-02",
    popularity: 60,
  },
  {
    slug: "meeting-notes-to-tasks",
    title: "Meeting notes to tasks",
    pitch: "Pulls the action items out of meeting notes and files them as tasks.",
    price: 49,
    isFree: false,
    category: "Operations",
    integrations: ["Calendar", "AI model", "Task manager"],
    difficulty: "Intermediate",
    setupMinutes: 35,
    n8nVersion: "1.0 or later",
    hosting: ["Cloud", "Self-hosted"],
    does: ["Starts when a calendar meeting ends", "Finds the action items in the notes", "Creates a task for each one"],
    useCases: [
      "Teams whose action items stay in the meeting notes",
      "Project leads who write up the same tasks after every call",
      "Client teams that need a record of who agreed to what",
    ],
    prerequisites: [
      "A calendar n8n can read, with notes attached to the event",
      "An API key for the AI model you want to use",
      "A task manager account with API access",
    ],
    thirdPartyCosts: "The AI model charges for each set of notes it reads. You pay that provider directly, on your own account.",
    setupAddonPrice: 99,
    includes,
    faq,
    n8nExport: "meeting-notes-to-tasks.json",
    builtProperly: ["errorHandling", "retries", "logging"],
    publishedAt: "2026-11-28",
    popularity: 85,
  },
  {
    slug: "feed-digest-with-summaries",
    title: "Feed digest with summaries",
    pitch: "Collects the feeds you follow into one short email with a summary of each story.",
    price: 0,
    isFree: true,
    category: "Content",
    integrations: ["RSS", "AI model", "Email"],
    difficulty: "Beginner",
    setupMinutes: 15,
    n8nVersion: "1.0 or later",
    hosting: ["Cloud", "Self-hosted"],
    does: ["Collects new posts from your feeds", "Drops duplicates and topics you’ve muted", "Writes a short summary of each", "Emails you one digest"],
    useCases: [
      "Marketers who follow many industry blogs",
      "Teams that want one shared reading list",
      "Newsletter writers collecting links",
    ],
    prerequisites: [
      "The addresses of the feeds you want to follow",
      "An API key for the AI model you want to use",
      "An email account to send the digest from",
    ],
    thirdPartyCosts: "The AI model charges for each story it summarizes. You pay that provider directly, on your own account.",
    setupAddonPrice: 49,
    includes,
    faq,
    n8nExport: "feed-digest-with-summaries.json",
    builtProperly: ["errorHandling", "retries", "idempotent", "logging"],
    publishedAt: "2026-11-24",
    popularity: 75,
  },
  {
    slug: "support-inbox-triage",
    title: "Support inbox triage",
    pitch: "Sorts support email by topic and urgency, and drafts a first reply for a person to approve.",
    price: 79,
    isFree: false,
    category: "Support",
    integrations: ["Email", "AI model", "Team chat"],
    difficulty: "Advanced",
    setupMinutes: 60,
    n8nVersion: "1.0 or later",
    hosting: ["Cloud", "Self-hosted"],
    does: ["Reads each new support email", "Labels it by topic and urgency", "Drafts a reply without sending it", "Posts urgent ones to team chat"],
    useCases: [
      "Support teams where urgent messages sit in the queue",
      "Small companies sharing one support inbox",
      "Managers who want a first draft ready, but a person to send it",
    ],
    prerequisites: [
      "A support inbox n8n can read and label",
      "An API key for the AI model you want to use",
      "A team chat workspace where you can add an app",
    ],
    thirdPartyCosts: "The AI model charges for each email it reads and each reply it drafts. You pay that provider directly, on your own account.",
    setupAddonPrice: 149,
    includes,
    faq,
    n8nExport: "support-inbox-triage.json",
    builtProperly: ["errorHandling", "retries", "rateLimits", "logging"],
    publishedAt: "2026-11-20",
    popularity: 65,
  },
  {
    slug: "low-stock-alert",
    title: "Low stock alert",
    pitch: "Checks stock levels each morning and tells you what to reorder.",
    price: 29,
    isFree: false,
    category: "Operations",
    integrations: ["Spreadsheet", "Team chat"],
    difficulty: "Beginner",
    setupMinutes: 20,
    n8nVersion: "1.0 or later",
    hosting: ["Cloud", "Self-hosted"],
    does: ["Reads your stock sheet every morning", "Finds items below the level you set", "Sends one message with the reorder list"],
    useCases: [
      "Shops that track stock in a spreadsheet",
      "Cafes and kitchens that reorder every week",
      "Small warehouses without an inventory system",
    ],
    prerequisites: [
      "A spreadsheet with one row per item and a reorder level",
      "A team chat workspace where you can add an app",
    ],
    thirdPartyCosts: "None beyond the accounts you already use.",
    setupAddonPrice: 49,
    includes,
    faq,
    n8nExport: "low-stock-alert.json",
    builtProperly: ["errorHandling", "retries", "logging"],
    publishedAt: "2026-11-15",
    popularity: 50,
  },
];

/** What the buyer pays: the workflow, plus our setup if they chose it. */
export const orderTotal = (workflow: Workflow, setup: boolean) => workflow.price + (setup ? workflow.setupAddonPrice : 0);

export const getWorkflow = (slug: string) => workflows.find((workflow) => workflow.slug === slug);

/** Same category first, then workflows that share the most apps. */
export const relatedWorkflows = (workflow: Workflow, count = 3) => {
  const score = (other: Workflow) =>
    (other.category === workflow.category ? 10 : 0) +
    other.integrations.filter((app) => workflow.integrations.includes(app)).length;
  return workflows
    .filter((other) => other.slug !== workflow.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, count);
};
