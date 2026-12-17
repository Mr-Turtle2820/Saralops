# SaralOps

Marketing and catalog site for SaralOps, a two-person studio that sells ready-made n8n workflows and builds custom ones.

**Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Motion. No database, auth or payment provider yet.

```bash
npm install              # once
npm run dev              # develop at http://localhost:3000
npm run build            # production build (ends with the n8n export check)
npm run lint
npm run check:site       # catalog filters, form rules, time zones
npm run check:contrast   # WCAG AA for every palette, and for text over the animated background
npm run check:exports    # no private n8n data in what visitors can download (runs after every build)
```

## Where things are

| What | Where |
| --- | --- |
| Company facts: email, links, hours, support period, founders, currency | `src/config/site.ts` |
| Workflow catalog, one entry per workflow | `src/content/workflows.ts` |
| n8n exports the canvases are drawn from | `src/content/workflows/*.json` |
| What each canvas says about a step, and its sample data | `src/content/canvas-notes.ts` |
| Animated background | `background` in `src/config/site.ts` |
| Services and their prices | `src/content/services.ts` |
| Page copy and FAQ | `src/content/site.ts` |
| Theme, dark and light | `siteTheme` in `src/lib/theme.ts` |

A `null` in the config shows as "[to be added]" on the site. Environment variables are listed in `.env.example`; copy it to `.env.local`. Set `NEXT_PUBLIC_SITE_URL` in production.

## Using a real n8n export

> **Never commit a real n8n export to this repository while it is public.** The exports are the paid product. The
> files in `src/content/workflows/` today are made-up samples. Real ones must live somewhere private (to be decided), and
> this repository may only ever hold samples.

1. In n8n, open the workflow, then the menu, then Download.
2. Save the file as `src/content/workflows/<slug>.json` and put that file name in the workflow's `n8nExport`.
3. Optional: in `src/content/canvas-notes.ts`, add a note under the node's exact name to change its wording or give it sample data. Remove the notes for the sample nodes it replaces.
4. Set `builtProperly` to what that export really has.
5. Run `npm run build`. It ends by checking that nothing private from the file is in the site.

Only node names, node types, positions and connections leave the file, plus whether a node has an error output. **Node names are public**, so keep client names out of them. Never import one of these files from a component or put one in `/public`.

App logos come from the simple-icons package. An app it doesn't have gets a tile with its first letter.

## Forms

`src/app/actions.ts` checks what was submitted, then stops at a TODO. Quotes will go to the n8n webhook in `N8N_QUOTE_WEBHOOK_URL`.

## Payments: not connected

The checkout page calls `createCheckout(slug, addons, email)` in `src/lib/payments.ts`, which returns `null` for now.
To connect a provider, implement that one function.

Candidates for selling in USD to buyers in many countries:

- **Lemon Squeezy, Paddle, Gumroad** act as merchant of record: they are the seller on paper, and they collect and pay sales tax and VAT.
- **Stripe** only processes the payment, so sales tax and VAT need handling separately.

Check current fees, and whether each one accepts sellers in our country, before choosing.
