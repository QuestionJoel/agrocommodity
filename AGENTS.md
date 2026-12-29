<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Approved roadmap sequence

Development must follow the approved roadmap in sequence.
Do not jump between pages or phases. Requirements relating
to future pages must be documented and implemented only
when their respective development phase is approved.

All public-facing pages must use the approved reusable
scroll animation system where appropriate. Preserve
accessibility, performance and responsive behaviour.
Do not introduce separate animation systems for
individual pages.

## Unique page imagery

Do not reuse agricultural photographs or illustrative content images across
different website pages or unrelated sections. Every page must have unique,
purpose-specific imagery. Shared brand assets and standard interface icons
are exempt.


## Mandatory Shared Header and Footer Policy

The Afro Commodities website must use one reusable header
and one reusable footer across all public-facing pages.

The approved homepage header and footer are the single
source of truth for the entire website.

### Mandatory Rules

- Never create a separate header or footer for an
  individual public-facing page.
- Never duplicate header or footer markup.
- Always inherit the existing shared public layout.
- Render the header and footer exactly once per page.
- Preserve the approved homepage navigation structure.
- Only the active navigation state may change by route.
- Never allow page-specific CSS to override shared
  header or footer styling.
- Do not modify shared components without explicit
  approval from the project owner.

### UI Reference Image Policy

When implementing a page using desktop or mobile
UI reference images:

- Ignore the header shown in the reference image.
- Ignore the footer shown in the reference image.
- Implement only the main page content.
- Reuse the approved shared header and footer.
- Do not introduce page-specific layout variations.

The existing approved shared components take precedence
over generated UI reference images.

### Verification

Before completing any public-facing page:

- Verify that the shared header and footer are used.
- Verify navigation consistency.
- Verify mobile navigation functionality.
- Verify that no duplicate header or footer exists.
- Verify that page-specific styles do not affect
  shared components.

These requirements apply to all existing and future
public-facing pages.

## Permanent commodity catalogue architecture

- When backend development is approved, the catalogue must be database-driven.
  The existing 12 commodities are temporary frontend demonstration data.
- Administrators must be able to create, edit, publish, unpublish and archive
  commodities. Adding a commodity must require no source changes or redeployment.
- Use one reusable dynamic route for every commodity. Never create hardcoded
  individual product pages.
- Commodity information and images must eventually be managed through the
  administrative dashboard.
- Preserve the shared public header and footer. Do not implement backend
  infrastructure before its approved development phase.

## Documentation continuity

Before each future development phase, read `AGENTS.md`, `context.md`,
`architecture.md`, `design.md`, `pages.md` and `roadmap.md`. Review outstanding
requirements relevant to the phase. Preserve documented architectural
decisions and unrelated instructions. Update the roadmap after each completed
phase and identify the documentation sections changed in the completion report.
