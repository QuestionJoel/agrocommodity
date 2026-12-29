<!-- architecture.md -->

# AFRO COMMODITIES — PROJECT ARCHITECTURE

## 1. Architecture Principles

- Modular architecture.
- Reusable components.
- Separation of presentation and business logic.
- Server-first rendering.
- Type-safe development.
- Centralised configuration.
- Scalable folder organisation.
- Minimal dependencies.

## 2. Recommended Project Structure

afro-commodities/
├── AGENTS.md
├── context.md
├── design.md
├── architecture.md
├── pages.md
├── roadmap.md
├── content.md
├── package.json
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
├── .env.example
├── .gitignore
│
├── public/
│   ├── brand/
│   │   ├── logo.png
│   │   ├── logo-white.png
│   │   └── favicon.png
│   ├── images/
│   │   ├── hero/
│   │   ├── commodities/
│   │   ├── services/
│   │   ├── agriculture/
│   │   ├── logistics/
│   │   ├── about/
│   │   └── insights/
│   └── icons/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── not-found.tsx
│   │   ├── error.tsx
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   │
│   │   ├── (public)/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── about/page.tsx
│   │   │   ├── commodities/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── services/page.tsx
│   │   │   ├── sourcing/page.tsx
│   │   │   ├── quality-assurance/page.tsx
│   │   │   ├── export-logistics/page.tsx
│   │   │   ├── become-a-supplier/page.tsx
│   │   │   ├── request-quote/page.tsx
│   │   │   ├── request-sample/page.tsx
│   │   │   ├── market-insights/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── faq/page.tsx
│   │   │   ├── contact/page.tsx
│   │   │   ├── privacy-policy/page.tsx
│   │   │   ├── terms/page.tsx
│   │   │   └── cookie-policy/page.tsx
│   │   │
│   │   └── api/
│   │       ├── enquiries/route.ts
│   │       ├── quotations/route.ts
│   │       ├── samples/route.ts
│   │       └── suppliers/route.ts
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── MobileNavigation.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Container.tsx
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Textarea.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Breadcrumbs.tsx
│   │   │   └── SectionHeading.tsx
│   │   ├── home/
│   │   ├── commodities/
│   │   ├── services/
│   │   ├── forms/
│   │   └── insights/
│   │
│   ├── config/
│   │   ├── site.ts
│   │   ├── navigation.ts
│   │   └── contact.ts
│   │
│   ├── data/
│   │   ├── commodities.ts
│   │   ├── services.ts
│   │   └── faq.ts
│   │
│   ├── lib/
│   │   ├── utils.ts
│   │   ├── validation/
│   │   └── server/
│   │
│   ├── services/
│   ├── hooks/
│   └── types/
│
├── prisma/
│   └── schema.prisma
│
└── tests/

This structure is a development target.

Create directories and files only when required.

Preserve existing equivalent structures where available.

## 3. Layout Architecture

### Root Layout

Responsible for:

- HTML document.
- Global styles.
- Fonts.
- Global metadata.
- Application-wide providers.

### Public Layout

Responsible for:

- Shared header.
- Shared navigation.
- Main content wrapper.
- Shared footer.

Individual pages must not recreate shared layouts.

## 4. Component Architecture

### UI Components

Reusable visual elements without page-specific business logic.

### Feature Components

Components associated with a particular business feature.

### Page Components

Responsible for assembling sections and loading page-specific data.

### Services

Responsible for business logic and external integrations.

### Data Layer

Responsible for data retrieval and persistence.

## 5. Configuration

Centralise company information.

src/config/site.ts

- Company name.
- Brand name.
- Website URL.
- Default metadata.
- Brand description.

src/config/contact.ts

- Email.
- Telephone.
- WhatsApp.
- Office address.
- Social links.

src/config/navigation.ts

- Navigation links.
- Footer links.
- Dropdown items.

Do not duplicate company information across multiple components.

## 6. Commodity Data Structure

The existing application uses `data/commodities.ts` as its central
TypeScript source. The homepage filters for featured, published records
and renders them with `components/commodity-card.tsx`. The six featured
records use local images in `public/images/commodities/`. The other six
remain planned until the catalogue phase.

Commodity records support:

- id
- slug
- name
- scientificName
- category
- shortDescription
- description
- image and imageAlt
- gallery
- countryOfOrigin
- availableGrades
- qualitySpecifications
- packagingOptions
- industrialApplications
- supplyAvailability
- minimumOrderQuantity
- featured
- publicationStatus

Unconfirmed commercial information remains null or empty. Supply is subject
to buyer requirements and supplier confirmation. No stock or pricing is implied.

The future listing is `/commodities` and the reusable detail route is
`/commodities/[slug]`. Documented slugs appear in `pages.md`. Until those
pages are approved and built, homepage details expand inline and the
catalogue action shows a pending notice. No database is needed for this phase.

## 7. Future Database Models

- User
- Staff
- Buyer
- Supplier
- Commodity
- CommodityCategory
- CommoditySpecification
- Enquiry
- QuotationRequest
- Quotation
- SampleRequest
- Inventory
- Warehouse
- CommodityBatch
- QualityInspection
- LaboratoryReport
- Contract
- Shipment
- ExportDocument
- Article
- AuditLog

Do not create these models until the relevant backend phase is approved.

## 8. API Architecture

Future public endpoints:

POST /api/enquiries
POST /api/quotations
POST /api/samples
POST /api/suppliers

Requirements:

- Server-side validation.
- Structured responses.
- Appropriate HTTP status codes.
- Spam protection.
- Error handling.
- Confidentiality.
- Safe persistence.

## 9. Environment Variables

Potential future environment variables:

NEXT_PUBLIC_SITE_URL=
DATABASE_URL=
DIRECT_URL=
EMAIL_FROM=
EMAIL_API_KEY=
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=

Never expose server credentials through NEXT_PUBLIC variables.

Only introduce environment variables required by implemented features.

## 10. Styling Architecture

- Use Tailwind CSS.
- Define shared design tokens centrally.
- Follow the installed Tailwind version.
- Use globals.css for global styling.
- Avoid duplicated styling definitions.
- Avoid unnecessary inline styles.
- Create reusable component variants where appropriate.

### Shared Motion

`components/ui/scroll-reveal.tsx` is the reusable client boundary for
IntersectionObserver-based reveals. Server components can pass content as
children without becoming client components. Observers are shared by threshold
and disconnected when no targets remain. Global CSS defines the variants,
responsive behaviour, reduced-motion overrides and visibility fallback.
Homepage hero entrances use the same motion timing and easing in CSS.

## 11. Asset Management

Store approved public assets inside public/.

Store private commercial documents separately from public website assets.

Never expose confidential documents through predictable public URLs.

## 12. Future Expansion

The architecture should accommodate:

- Administrative dashboard.
- Buyer portal.
- Supplier portal.
- Warehouse management.
- Quality assurance management.
- Export operations.
- Shipment monitoring.
- Multilingual support.
- Multi-currency quotations.

Maintain compatibility without prematurely implementing future modules.


## Shared Public Layout Architecture

### Objective

Maintain a single source of truth for the website
header, footer and public-facing layout.

### Shared Components

Use the existing shared components.

Recommended component locations:

components/site-header.tsx
components/site-footer.tsx

Do not create duplicate components if equivalent
components already exist.

### Layout Structure

Root Layout
    Public Layout
        SiteHeader
        Main Page Content
        SiteFooter

The shared layout must render the header and footer.

Individual public pages must render only their
respective page content.

### Public Routes

The shared public layout applies to:

- /
- /about
- /services
- /sourcing
- /quality-assurance
- /export-logistics
- /commodities
- /commodities/[slug]
- All future public-facing routes.

### Architectural Restrictions

- No duplicated header markup.
- No duplicated footer markup.
- No independent page-level navigation.
- No page-specific footer components.
- No conflicting global CSS selectors.
- No unnecessary layout restructuring.
- No duplicate main landmarks.

### Navigation Configuration

Maintain a centralised navigation configuration.

Desktop and mobile navigation must consume the
same navigation data.

Active navigation states must reflect the current
route.

### Future Administrative Layouts

Administrative dashboards, buyer portals and supplier
portals may use separate layouts when their development
phases are approved.

These layouts must not interfere with the shared
public website layout.

### Maintenance

Any approved modification to the shared header or
footer must automatically apply across all public
pages without requiring individual page changes.

The current public routes inherit `app/layout.tsx` directly. It renders
`components/site-header.tsx` and `components/site-footer.tsx` once around
the page content. Both use `data/site.ts` for navigation. Shared styling
lives in `app/globals.css`; route styles must not select the header, footer
or their descendants. Future administrative layouts remain separate.

### Database-driven commodity architecture

Keep a centralised commodity model and separate presentation from data access.
All public product pages must use the reusable `/commodities/[slug]` route.
The temporary frontend records will migrate to database-backed records when
backend development is approved. Public listing and detail views must reflect
published changes automatically without source edits or redeployment.

Future administration must support commodity and category CRUD, image storage
and galleries, draft and publication management, unpublishing and archiving,
role-based permissions and administrative audit history. Image storage must
support managed uploads and associated metadata. Preserve the shared public
layout throughout migration. Do not select or install backend technologies
without explicit approval.
