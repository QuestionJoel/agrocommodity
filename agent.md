<!-- AGENTS.md -->

# AFRO COMMODITIES — CODEX DEVELOPMENT INSTRUCTIONS

## 1. Mandatory Project Reading

Before starting any development task, read:

- context.md
- AGENTS.md
- design.md
- architecture.md
- pages.md
- roadmap.md
- content.md

Inspect the existing project structure and relevant implementation files before making changes.

## 2. General Development Rules

- Follow the existing project architecture.
- Preserve existing working functionality.
- Never rewrite the entire project unnecessarily.
- Never remove existing features without approval.
- Never introduce unrelated functionality.
- Never change business logic during a UI-only task.
- Never modify unrelated files unnecessarily.
- Never overwrite user changes.
- Avoid unnecessary dependencies.
- Avoid unnecessary architectural abstractions.
- Write production-quality code.
- Keep components reusable and maintainable.
- Use meaningful variable and function names.
- Follow consistent formatting.
- Resolve errors introduced during implementation.

## 3. Technology Requirements

Use:

- Next.js App Router
- React
- TypeScript
- TSX
- Tailwind CSS
- Lucide React

Use PostgreSQL and Prisma when backend development is approved.

Rules:

- Use TSX for React components.
- Use TypeScript for utilities and services.
- Do not introduce JSX files.
- Do not use the Next.js Pages Router.
- Follow the installed package versions.
- Do not downgrade dependencies.
- Do not replace the existing technology stack.
- Use Server Components by default.
- Use Client Components only where interactive behaviour is required.

## 4. Dependency Installation

The project owner installs dependencies locally.

Do not install new dependencies automatically.

When a dependency is required:

1. Explain its purpose.
2. Check whether an existing dependency can perform the task.
3. Provide the exact installation command.
4. Identify the files that require the dependency.
5. Clearly state any verification blocked by its absence.

## 5. UI Development Workflow

Before designing any individual page:

1. Identify the page being implemented.
2. Check whether a reference image has been provided.
3. Request desktop and mobile reference images if missing.
4. Inspect existing shared components.
5. Reuse existing layouts.
6. Implement the approved design.
7. Preserve existing functionality.
8. Verify responsiveness.

Do not invent a completely different design when a reference image exists.

## 6. Shared Components

Always check for existing implementations of:

- Header
- Navigation
- Mobile navigation
- Footer
- Buttons
- Commodity cards
- Forms
- Input fields
- Dropdowns
- Breadcrumbs
- Modals
- Loading indicators
- Notifications
- Pagination
- Search components

Do not duplicate shared components inside individual pages.

## 7. Responsive Design

Every page must support:

- 1920px
- 1440px
- 1280px
- 1024px
- 768px
- 430px
- 390px
- 375px
- 360px

Requirements:

- No unintended horizontal scrolling.
- No overlapping elements.
- No clipped text.
- No distorted images.
- No inaccessible buttons.
- No broken mobile navigation.
- No desktop-only functionality.
- No unnecessary empty spaces.

## 8. Images and Brand Assets

- Use company-provided brand assets.
- Preserve the original company logo.
- Do not recreate or modify the logo without approval.
- Use transparent logo assets where appropriate.
- Use Next.js Image for suitable image assets.
- Provide meaningful alternative text.
- Maintain original image proportions.
- Optimise image loading.
- Avoid embedding base64 images in components.
- Do not use unapproved external image URLs.
- Never represent stock photographs as actual company facilities.

## 9. Forms

All forms must support:

- Accessible labels.
- Appropriate input types.
- Validation.
- Required field indicators.
- Loading states.
- Error states.
- Success states.
- Keyboard navigation.
- Mobile-friendly input controls.

Placeholders must disappear naturally when users begin typing.

Never display successful submission messages unless the submission has actually succeeded.

## 10. Functional Behaviour

Every visible interactive element must have an intended function.

This includes:

- Navigation links.
- Buttons.
- Dropdowns.
- Search controls.
- Commodity filters.
- Pagination.
- Contact links.
- Social media links.
- Form submissions.
- Mobile menus.

Avoid empty links, meaningless buttons and fake interactions.

## 11. Data Integrity

- Never fabricate business information.
- Never hardcode fake business achievements.
- Never invent company contact details.
- Never generate fake commodity prices.
- Never invent product laboratory results.
- Never display unverified certifications.
- Keep development fixtures separate from production data.

## 12. Security

- Never expose private environment variables.
- Never place database credentials in frontend code.
- Never commit secrets.
- Validate submitted data on the server.
- Apply appropriate authorisation checks.
- Protect forms against spam and abuse.
- Validate uploaded file types and sizes.
- Keep sensitive commercial documents private.
- Avoid logging confidential customer information.

## 13. Search Engine Optimisation

Each public page should support:

- Unique page title.
- Relevant meta description.
- Canonical URL where configured.
- Open Graph metadata.
- Semantic HTML.
- Appropriate heading hierarchy.
- Descriptive image alternative text.
- Search-engine-friendly URLs.

Implement structured data only using verified business information.

## 14. Testing

After implementation, run available project checks.

Where available:

- npm run lint
- npm run typecheck
- npm run test
- npm run build

Check the actual package.json scripts before execution.

Verify:

- TypeScript correctness.
- Component rendering.
- Navigation.
- Responsive behaviour.
- Form validation.
- Browser console errors.
- Existing functionality.

Do not claim a test passed unless it was executed successfully.

## 15. Development Boundaries

Work only within the requested phase or feature.

Do not automatically implement the next phase.

Do not create database migrations during UI-only tasks.

Do not implement payments, authentication, administrative dashboards or other advanced functionality unless requested.

## 16. Completion Report

After completing each task, provide:

- Work completed.
- Files created.
- Files modified.
- Dependencies required.
- Installation commands.
- Tests performed.
- Outstanding issues.
- Recommended next development step.

Keep the report concise and accurate.

## 17. Instruction Priority

Follow the latest explicit instructions from the project owner.

When instructions conflict, preserve existing working functionality and identify any material uncertainty before making irreversible changes.