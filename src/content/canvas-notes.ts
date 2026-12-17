import type { NodeNote } from "@/lib/n8n-graph";

/**
 * Words and made-up results for the workflow canvases: workflow slug, then node name exactly as it is in n8n.
 * All optional. A node without a note gets wording from its type. Nothing here comes from a real run.
 */
export const canvasNotes: Record<string, Record<string, NodeNote>> = {
  "invoice-emails-to-spreadsheet": {
    "New email": {
      operation: "On message received",
      does: "Checks the inbox every minute and picks up new messages that have an attachment.",
      sample: { items: 3, ms: 412, columns: ["From", "Subject"], rows: [["Northwind", "Invoice 2041"], ["Acme Print", "Invoice 778"], ["Team lunch", "Photos"]] },
    },
    "Is it an invoice?": {
      operation: "Check the subject and text",
      does: "Looks for invoice wording. Anything else is left in the inbox.",
      sample: { items: 2, columns: ["Subject", "Invoice"], rows: [["Invoice 2041", "true"], ["Invoice 778", "true"], ["Photos", "false"]] },
    },
    "Read details": {
      operation: "Pull out the fields",
      does: "Asks an AI model for the supplier, the amount and the due date. If it can’t tell, a person is asked instead.",
      sample: { items: 2, ms: 1840, columns: ["Supplier", "Amount", "Due"], rows: [["Northwind", "$420.00", "Jan 12"], ["Acme Print", "$96.50", "Jan 20"]] },
    },
    "Format row": {
      operation: "Skip repeats, fix dates",
      does: "Puts dates and amounts in one format, and skips an invoice it has already filed.",
      sample: { items: 2, ms: 18, columns: ["Invoice", "Amount"], rows: [["2041", "420.00"], ["778", "96.50"]] },
    },
    "Add to sheet": {
      operation: "Append or update row",
      does: "Adds one row per invoice. The same invoice updates its row instead of adding another.",
      sample: { items: 2, ms: 610, columns: ["Row", "Supplier"], rows: [["118", "Northwind"], ["119", "Acme Print"]] },
    },
    "Tell the team": {
      operation: "Post a message",
      does: "Posts a short note to your team chat with what was filed.",
      sample: { items: 2, ms: 230, columns: ["Message"], rows: [["Filed Northwind, $420.00"], ["Filed Acme Print, $96.50"]] },
    },
    "Leave it alone": { operation: "Not an invoice", does: "Messages that aren’t invoices stop here, untouched.", sample: { items: 1 } },
    "Flag for a person": { operation: "Post a message", does: "If an invoice can’t be read, it goes to a person with a link to the email, so nothing is lost." },
  },
  "form-lead-to-crm": {
    "Form submitted": {
      operation: "On new response",
      does: "Starts the moment someone submits your form. The request is checked to be sure it came from the form tool.",
      sample: { items: 1, ms: 38, columns: ["Name", "Email"], rows: [["Priya", "PRIYA@example.com "]] },
    },
    "Clean the fields": {
      operation: "Tidy name and email",
      does: "Trims spaces and puts the email in lower case, so the same person isn’t saved twice.",
      sample: { items: 1, columns: ["Name", "Email"], rows: [["Priya", "priya@example.com"]] },
    },
    "Save contact": {
      operation: "Create or update contact",
      does: "Finds the contact by email and updates it, or creates a new one.",
      sample: { items: 1, ms: 540, columns: ["Contact", "Stage"], rows: [["Priya", "Lead"]] },
    },
    "Post the lead": {
      operation: "Post a message",
      does: "Tells your sales channel who came in and from where.",
      sample: { items: 1, ms: 226, columns: ["Message"], rows: [["New lead: Priya"]] },
    },
    "Post it anyway": { operation: "Post a message", does: "If the CRM is down, the lead still reaches the team, with the details to add later." },
  },
  "failed-payment-chaser": {
    "Payment failed": {
      operation: "On failed payment",
      does: "Starts when a card payment fails. The request’s signature is checked first.",
      sample: { items: 1, ms: 44, columns: ["Customer", "Amount"], rows: [["Harbor Studio", "$59.00"]] },
    },
    "Wait 3 days": { operation: "Pause", does: "Gives the card company’s own retry time to work.", sample: { items: 1, ms: 5 } },
    "Check the payment": {
      operation: "Get the charge",
      does: "Looks the payment up again, so nobody is chased for something they have paid.",
      sample: { items: 1, ms: 318, columns: ["Customer", "Paid"], rows: [["Harbor Studio", "no"]] },
    },
    "Still unpaid?": { operation: "Check the status", does: "Only unpaid ones go on to a reminder.", sample: { items: 1, columns: ["Customer", "Unpaid"], rows: [["Harbor Studio", "true"]] } },
    "Send reminder": {
      operation: "Send a message",
      does: "Sends a polite email with a link to update the card.",
      sample: { items: 1, ms: 436, columns: ["To", "Sent"], rows: [["Harbor Studio", "yes"]] },
    },
    "Already paid": { operation: "Stop here", does: "Paid in the meantime, so no email is sent.", sample: { items: 0 } },
    "Email us instead": { operation: "Send a message", does: "If the payment can’t be checked, you get an email and the customer doesn’t." },
  },
  "nightly-database-backup": {
    "Every night": { operation: "Every day at 2:00", does: "Starts by itself each night, at a time you choose.", sample: { items: 1, ms: 4 } },
    "Export data": {
      operation: "Run a query",
      does: "Reads the tables you picked, with an account that can’t change anything.",
      sample: { items: 1280, ms: 2310, columns: ["Table", "Rows"], rows: [["orders", "1,042"], ["customers", "238"]] },
    },
    "Make the file": { operation: "Convert to CSV", does: "Writes the rows into one dated file.", sample: { items: 1, ms: 96, columns: ["File"], rows: [["orders-2026-12-18.csv"]] } },
    "Store copy": { operation: "Upload file", does: "Puts the file in cloud storage, away from your server.", sample: { items: 1, ms: 1460, columns: ["File", "Stored"], rows: [["orders-2026-12-18.csv", "yes"]] } },
    "Stop and report": { operation: "Stop with a reason", does: "If the export fails, the run is marked as failed with the reason, so it can’t go unnoticed." },
  },
  "meeting-notes-to-tasks": {
    "Meeting ends": { operation: "On event ended", does: "Starts when a meeting in your calendar finishes.", sample: { items: 1, ms: 356, columns: ["Meeting", "Notes"], rows: [["Website review", "yes"]] } },
    "Any notes?": { operation: "Check for notes", does: "Meetings without notes stop here.", sample: { items: 1, columns: ["Meeting", "Notes"], rows: [["Website review", "true"]] } },
    "Find the actions": {
      operation: "List the action items",
      does: "Asks an AI model who agreed to do what, and by when.",
      sample: { items: 1, ms: 2260, columns: ["Actions found"], rows: [["3"]] },
    },
    "One per action": {
      operation: "One item each",
      does: "Turns the list into separate items, so each becomes its own task.",
      sample: { items: 3, columns: ["Action", "Owner"], rows: [["Send the new copy", "Ana"], ["Book the photographer", "Tom"], ["Check the domain", "Ana"]] },
    },
    "Create tasks": {
      operation: "Create a page",
      does: "Adds each task to your task manager with its owner and date.",
      sample: { items: 3, ms: 1130, columns: ["Task", "Due"], rows: [["Send the new copy", "Dec 21"], ["Book the photographer", "Dec 22"], ["Check the domain", "Dec 22"]] },
    },
    "Nothing to do": { operation: "No notes", does: "There was nothing to read, so nothing happens.", sample: { items: 0 } },
    "File the raw notes": { operation: "Create a page", does: "If the notes can’t be read, they’re filed for a person to go through." },
  },
  "feed-digest-with-summaries": {
    "New posts": {
      operation: "On new post",
      does: "Checks the feeds you follow every hour.",
      sample: { items: 5, ms: 324, columns: ["Post"], rows: [["How we cut build times"], ["Sponsored: try this"], ["A calmer inbox"]] },
    },
    "Remove repeats": { operation: "Skip seen posts", does: "Remembers what it has already sent you, so a story only appears once.", sample: { items: 4, ms: 9, columns: ["New", "Repeats"], rows: [["4", "1"]] } },
    "Drop muted topics": { operation: "Keep matching items", does: "Leaves out the topics you’ve muted.", sample: { items: 3, columns: ["Post"], rows: [["How we cut build times"], ["A calmer inbox"], ["Notes on pricing"]] } },
    Summarize: { operation: "Two sentences each", does: "Asks an AI model for a short summary of each story.", sample: { items: 3, ms: 2940, columns: ["Post", "Summary"], rows: [["A calmer inbox", "Two rules that…"]] } },
    "Build the digest": { operation: "Combine items", does: "Puts the stories together in one email.", sample: { items: 1, ms: 3, columns: ["Stories"], rows: [["3"]] } },
    "Send the email": { operation: "Send a message", does: "Sends you one digest instead of many alerts.", sample: { items: 1, ms: 418, columns: ["To", "Sent"], rows: [["You", "yes"]] } },
    "Use the headline": { operation: "Set fields", does: "If a summary fails, the story still goes out with its headline." },
  },
  "support-inbox-triage": {
    "New ticket": {
      operation: "On message received",
      does: "Picks up each new email in the support inbox.",
      sample: { items: 2, ms: 398, columns: ["Subject"], rows: [["I was charged twice"], ["How do I add a user?"]] },
    },
    "Read and label": {
      operation: "Topic and urgency",
      does: "Asks an AI model what the email is about and how urgent it is.",
      sample: { items: 2, ms: 1620, columns: ["Topic", "Urgency"], rows: [["Billing", "high"], ["How-to", "low"]] },
    },
    "Language model": { operation: "Chat model", does: "The AI model that reads the email. You can swap it for another one." },
    "Answer format": { operation: "Fixed fields", does: "Makes the AI model answer with a topic and an urgency, and nothing else." },
    "Add the labels": { operation: "Add labels", does: "Puts the topic on the email in your inbox.", sample: { items: 2, ms: 372, columns: ["Subject", "Label"], rows: [["I was charged twice", "Billing"], ["How do I add a user?", "How-to"]] } },
    "Urgent?": { operation: "Check the urgency", does: "Urgent emails alert the team. All of them get a draft.", sample: { items: 2, columns: ["Subject", "Urgent"], rows: [["I was charged twice", "true"], ["How do I add a user?", "false"]] } },
    "Alert the team": { operation: "Post a message", does: "Posts urgent ones to your team chat right away.", sample: { items: 1, ms: 218, columns: ["Message"], rows: [["Urgent: I was charged twice"]] } },
    "Write a draft": { operation: "Draft a reply", does: "Writes a first reply for a person to check.", sample: { items: 2, ms: 2480, columns: ["Draft"], rows: [["Thanks for writing in…"], ["You can add a user…"]] } },
    "Save the draft": { operation: "Create a draft", does: "Saves the reply as a draft. It never sends anything itself.", sample: { items: 2, ms: 405, columns: ["Draft", "Sent"], rows: [["Billing reply", "no"], ["How-to reply", "no"]] } },
    "Sort by hand": { operation: "Post a message", does: "If the email can’t be read, a person is asked to sort it." },
  },
  "low-stock-alert": {
    "Every morning": { operation: "Every day at 7:00", does: "Starts by itself each morning.", sample: { items: 1, ms: 4 } },
    "Read stock": {
      operation: "Get rows",
      does: "Reads every row of your stock sheet.",
      sample: { items: 48, ms: 690, columns: ["Item", "Stock", "Reorder at"], rows: [["Oat milk", "4", "12"], ["Paper cups", "900", "400"], ["Filters", "2", "6"]] },
    },
    "Below the limit?": { operation: "Compare with your level", does: "Keeps only the items that have dropped below the level you set.", sample: { items: 2, columns: ["Item", "Low"], rows: [["Oat milk", "true"], ["Paper cups", "false"], ["Filters", "true"]] } },
    "Build the list": { operation: "Combine items", does: "Puts everything to reorder in one list.", sample: { items: 1, columns: ["List"], rows: [["Oat milk, Filters"]] } },
    "Send the list": { operation: "Post a message", does: "Sends one message with the list, not one for each item.", sample: { items: 1, ms: 241, columns: ["Message"], rows: [["Reorder: Oat milk, Filters"]] } },
    "Enough in stock": { operation: "Nothing to do", does: "These don’t need reordering.", sample: { items: 46 } },
    "Report the problem": { operation: "Post a message", does: "If the sheet can’t be read, you’re told, so silence always means stock is fine." },
  },
};
