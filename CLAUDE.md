@AGENTS.md

# SaralOps

Facts and settings live in `src/config/site.ts`, the catalog in `src/content/workflows.ts`. See README.md.

## Paid workflow files

`src/content/workflows/*.json` are mock sample exports. REAL n8n exports are the paid product and must NEVER be committed
to this repository while it is public. They will live in a private location, still to be decided. Only commit samples.

### Git workflow (always follow)
- After finishing ANY task that changes files, and before reporting done:
  1. Run `npm run build` and `npm run lint`. If either fails, fix it or report it. Never commit a broken build.
  2. Run `git status` and review the diff. Make sure there are no secrets, no .env files, no real paid workflow exports and nothing from design/recordings/.
  3. Commit with a Conventional Commit message that describes the change (feat:, fix:, style:, refactor:, chore:, docs:), e.g. "feat: add circular theme-reveal transition". Split unrelated changes into separate commits.
  4. Run `git pull --rebase origin main`, then `git push origin main`.
  5. In the final report, include the commit hash(es) and the GitHub link to the latest commit.
- NEVER force-push, rewrite history, delete branches, change the remote, or commit .env files. If a pull has conflicts, stop and ask.
- If a push is rejected or authentication fails, stop and tell the user what to run. Never put credentials in commands or files.
