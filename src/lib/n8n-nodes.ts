/** What we know about n8n's node types: a name, an icon and plain words, used until a workflow brings its own. */

/** `app` is a simple-icons slug, `glyph` one of our own icons, `letter` the fallback when neither exists. */
export type NodeIcon = { app: string } | { glyph: Glyph } | { letter: string };
export type Glyph = "ai" | "branch" | "clock" | "code" | "copy" | "edit" | "file" | "filter" | "form" | "globe" | "layers" | "mail" | "merge" | "split" | "stop" | "skip" | "wait" | "webhook";

type Known = { kind: string; icon: NodeIcon; operation: string; does: string; ms?: number; outputs?: string[] };

const known: Record<string, Known> = {
  // Apps
  gmail: { kind: "Gmail", icon: { app: "gmail" }, operation: "Send a message", does: "Sends or updates an email in Gmail.", ms: 420 },
  googleSheets: { kind: "Google Sheets", icon: { app: "googlesheets" }, operation: "Append row", does: "Reads or writes rows in a Google Sheet.", ms: 610 },
  googleDrive: { kind: "Google Drive", icon: { app: "googledrive" }, operation: "Upload file", does: "Stores or fetches a file in Google Drive.", ms: 930 },
  googleCalendar: { kind: "Google Calendar", icon: { app: "googlecalendar" }, operation: "Read event", does: "Reads or changes events in Google Calendar.", ms: 350 },
  hubspot: { kind: "HubSpot", icon: { app: "hubspot" }, operation: "Create or update contact", does: "Works with records in HubSpot.", ms: 540 },
  notion: { kind: "Notion", icon: { app: "notion" }, operation: "Create a page", does: "Adds or updates pages in Notion.", ms: 480 },
  postgres: { kind: "Postgres", icon: { app: "postgresql" }, operation: "Run a query", does: "Reads or writes rows in a Postgres database.", ms: 260 },
  stripe: { kind: "Stripe", icon: { app: "stripe" }, operation: "Get a charge", does: "Looks up or changes records in Stripe.", ms: 310 },
  // Its logo is a whole word, too small to read on a node.
  typeform: { kind: "Typeform", icon: { letter: "T" }, operation: "On new response", does: "Starts when someone submits the form.", ms: 40 },
  slack: { kind: "Slack", icon: { letter: "S" }, operation: "Post a message", does: "Posts a message to a Slack channel.", ms: 230 },
  openAi: { kind: "OpenAI", icon: { letter: "O" }, operation: "Message a model", does: "Sends the text to an OpenAI model and returns its answer.", ms: 1840 },
  lmChatOpenAi: { kind: "OpenAI Chat Model", icon: { letter: "O" }, operation: "Chat model", does: "The AI model that the step above asks.", ms: 0 },
  // n8n's own
  scheduleTrigger: { kind: "Schedule Trigger", icon: { glyph: "clock" }, operation: "On a schedule", does: "Starts the workflow at the time you set.", ms: 4 },
  webhook: { kind: "Webhook", icon: { glyph: "webhook" }, operation: "On request", does: "Starts when another app calls a private address.", ms: 6 },
  formTrigger: { kind: "Form Trigger", icon: { glyph: "form" }, operation: "On form submission", does: "Starts when someone submits a form made in n8n.", ms: 6 },
  rssFeedReadTrigger: { kind: "RSS Feed Trigger", icon: { app: "rss" }, operation: "On new post", does: "Starts when a feed has something new.", ms: 320 },
  if: { kind: "IF", icon: { glyph: "branch" }, operation: "Check a condition", does: "Sends each item one way or the other.", ms: 3, outputs: ["true", "false"] },
  switch: { kind: "Switch", icon: { glyph: "branch" }, operation: "Choose a route", does: "Sends each item down the route that fits it.", ms: 3 },
  filter: { kind: "Filter", icon: { glyph: "filter" }, operation: "Keep matching items", does: "Lets through only the items that match.", ms: 3 },
  code: { kind: "Code", icon: { glyph: "code" }, operation: "Run JavaScript", does: "Reshapes the data with a few lines of code.", ms: 18 },
  set: { kind: "Edit Fields", icon: { glyph: "edit" }, operation: "Set fields", does: "Renames, adds or tidies fields.", ms: 2 },
  merge: { kind: "Merge", icon: { glyph: "merge" }, operation: "Combine branches", does: "Joins two branches back into one.", ms: 4 },
  wait: { kind: "Wait", icon: { glyph: "wait" }, operation: "Pause", does: "Pauses, then carries on where it left off.", ms: 5 },
  splitOut: { kind: "Split Out", icon: { glyph: "split" }, operation: "One item each", does: "Turns a list into separate items.", ms: 3 },
  splitInBatches: { kind: "Loop Over Items", icon: { glyph: "split" }, operation: "Work in batches", does: "Works through the items a few at a time.", ms: 3, outputs: ["done", "loop"] },
  aggregate: { kind: "Aggregate", icon: { glyph: "layers" }, operation: "Combine items", does: "Gathers separate items into one.", ms: 3 },
  removeDuplicates: { kind: "Remove Duplicates", icon: { glyph: "copy" }, operation: "Skip repeats", does: "Drops items it has already seen.", ms: 9 },
  convertToFile: { kind: "Convert to File", icon: { glyph: "file" }, operation: "Make a file", does: "Writes the data into a file.", ms: 46 },
  httpRequest: { kind: "HTTP Request", icon: { glyph: "globe" }, operation: "Call an API", does: "Asks another service for data, or sends it some.", ms: 380 },
  noOp: { kind: "No Operation", icon: { glyph: "skip" }, operation: "Nothing to do", does: "Ends this branch without doing anything.", ms: 1 },
  stopAndError: { kind: "Stop and Error", icon: { glyph: "stop" }, operation: "Stop with a reason", does: "Stops the run and records why.", ms: 1 },
  emailSend: { kind: "Send Email", icon: { glyph: "mail" }, operation: "Send an email", does: "Sends an email from your own mail server.", ms: 420 },
  chainLlm: { kind: "Basic LLM Chain", icon: { glyph: "ai" }, operation: "Ask an AI model", does: "Asks an AI model one question about each item.", ms: 1620 },
  agent: { kind: "AI Agent", icon: { glyph: "ai" }, operation: "AI agent", does: "Lets an AI model choose which tools to use.", ms: 4200 },
  outputParserStructured: { kind: "Structured Output Parser", icon: { glyph: "code" }, operation: "Answer format", does: "Makes the AI model answer in fixed fields.", ms: 0 },
};

/** "googleSheetsTrigger" to "Google Sheets Trigger". */
const humanize = (type: string) =>
  type.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/^./, (first) => first.toUpperCase());

/** Anything can be dropped in: a type we have no entry for gets its own name, and its logo if simple-icons has one. */
export function describeNode(fullType: string): Required<Omit<Known, "outputs">> & { outputs?: string[]; trigger: boolean } {
  const type = fullType.slice(fullType.lastIndexOf(".") + 1);
  const trigger = /trigger$/i.test(type) || type === "webhook";
  const exact = Object.hasOwn(known, type) ? known[type] : undefined;
  if (exact) return { ms: 120, ...exact, trigger };
  const app = type.replace(/(Tool)?(Trigger)?$/, "");
  const base = Object.hasOwn(known, app) ? known[app] : undefined;
  const kind = base ? `${base.kind}${trigger ? " Trigger" : ""}` : humanize(type);
  return {
    kind,
    icon: base?.icon ?? { app: app.toLowerCase() },
    operation: trigger ? "On a new event" : (base?.operation ?? kind),
    does: trigger ? `Starts when something new happens in ${base?.kind ?? humanize(app)}.` : (base?.does ?? `Works with ${humanize(app)}.`),
    ms: trigger ? 40 : 120,
    trigger,
  };
}
