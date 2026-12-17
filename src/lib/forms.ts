/** Shared by the browser (instant feedback) and the server actions (which can't trust the browser). */

export const budgets = ["< $300", "$300–$800", "$800–$2,000", "$2,000+", "Not sure yet"];
export const timelines = ["As soon as possible", "Within a month", "In one to three months", "Just exploring"];
export const sources = ["Upwork", "Search", "Social media", "A friend or colleague", "Somewhere else"];

export type Quote = {
  name: string;
  email: string;
  company: string;
  details: string;
  apps: string[];
  budget: string;
  timeline: string;
  source: string;
  /** Slug of the workflow they came from, if any. */
  workflow: string;
  /** They also picked the done-for-you setup. */
  setup: boolean;
};

export type ContactMessage = { name: string; email: string; message: string };

export type Errors<T> = Partial<Record<keyof T, string>>;

export const emptyQuote: Quote = {
  name: "",
  email: "",
  company: "",
  details: "",
  apps: [],
  budget: "",
  timeline: "",
  source: "",
  workflow: "",
  setup: false,
};

const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");
const record = (value: unknown) => (typeof value === "object" && value !== null ? (value as Record<string, unknown>) : {});

export const maxDetails = 4000;

export const cleanQuote = (input: unknown): Quote => {
  const raw = record(input);
  return {
    name: text(raw.name, 100),
    email: text(raw.email, 200),
    company: text(raw.company, 100),
    details: text(raw.details, maxDetails),
    apps: Array.isArray(raw.apps) ? raw.apps.slice(0, 30).map((app) => text(app, 50)).filter(Boolean) : [],
    budget: text(raw.budget, 50),
    timeline: text(raw.timeline, 50),
    source: text(raw.source, 50),
    workflow: text(raw.workflow, 100),
    setup: raw.setup === true,
  };
};

export const cleanContact = (input: unknown): ContactMessage => {
  const raw = record(input);
  return { name: text(raw.name, 100), email: text(raw.email, 200), message: text(raw.message, maxDetails) };
};

export const emailError = (email: string) =>
  !email.trim()
    ? "Enter your email address"
    : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
      ? undefined
      : "Enter an email like name@company.com";

const present = <T,>(errors: Errors<T>): Errors<T> =>
  Object.fromEntries(Object.entries(errors).filter(([, message]) => message)) as Errors<T>;

export const validateQuote = (quote: Quote): Errors<Quote> =>
  present<Quote>({
    name: quote.name.trim() ? undefined : "Enter your name",
    email: emailError(quote.email),
    details: quote.details.trim().length >= 20 ? undefined : "Add a sentence or two, at least 20 characters",
    apps: quote.apps.length ? undefined : "Choose at least one app, or Something else",
    budget: budgets.includes(quote.budget) ? undefined : "Choose a budget range",
    timeline: timelines.includes(quote.timeline) ? undefined : "Choose a timeline",
    source: sources.includes(quote.source) ? undefined : "Choose how you found us",
  });

export const validateContact = (contact: ContactMessage): Errors<ContactMessage> =>
  present<ContactMessage>({
    name: contact.name.trim() ? undefined : "Enter your name",
    email: emailError(contact.email),
    message: contact.message.trim() ? undefined : "Write a short message",
  });
