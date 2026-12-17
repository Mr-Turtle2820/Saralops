/** Site copy that isn’t a company fact. Facts live in src/config/site.ts. */

export const navigation = [
  { label: "Workflows", href: "/workflows" },
  { label: "Services", href: "/services" },
  { label: "How we work", href: "/#how" },
  { label: "About", href: "/about" },
];

export const legalLinks = [
  { label: "Terms of service", href: "/legal/terms" },
  { label: "Refund policy", href: "/legal/refund-policy" },
  { label: "Privacy policy", href: "/legal/privacy" },
];

export const processSteps = [
  { title: "Discover", body: "We pin down the event that starts the work, the apps it touches, and what done looks like." },
  { title: "Build", body: "We build the workflow in n8n and show you how it runs while it is still easy to change." },
  { title: "Test", body: "We feed it empty fields, duplicates and timeouts until it handles them." },
  { title: "Handover", body: "You get the workflow file and notes on every node, so your team can run it without us." },
];

export type Question = { question: string; answer: string };

export const generalFaq: Question[] = [
  {
    question: "What is n8n?",
    answer:
      "A tool for connecting apps and automating the steps between them. You arrange nodes on a canvas, and the workflow runs in n8n’s cloud or on your own server.",
  },
  {
    question: "Do I need to know how to code?",
    answer: "Not to use a ready-made workflow. You import the file, connect your own accounts and switch it on. The guide covers each step.",
  },
  {
    question: "Can you change a workflow before I use it?",
    answer: "Yes. Choose “Request customization” on any workflow and tell us what should work differently.",
  },
  {
    question: "Can you build something that isn’t in the catalog?",
    answer: "Yes, that is our custom build service. Send us the task you want to stop doing by hand and the apps involved.",
  },
  {
    question: "How do I pay?",
    answer: "Online checkout isn’t open yet. Until it is, request the workflow and we’ll arrange payment with you directly, in US dollars.",
  },
];
