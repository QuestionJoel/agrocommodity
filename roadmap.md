<!-- roadmap.md -->

# AFRO COMMODITIES — DEVELOPMENT ROADMAP

## Development Status

Current status: Phase One (shared foundation and homepage) approved and closed
by the project owner. About Us and Our Services are visually approved.
Commodity Sourcing and Quality Assurance are approved to proceed. Export and
Logistics is in progress.

The existing numbered roadmap separates the foundation (Phase 1) and homepage
(Phase 2). The owner approved their delivered scope together as Phase One.
About Us is the first item under Phase 3 — Company and Services. Preserve
this sequence and the existing phase headings. Other pages remain pending.

### Phase One closure — approved scope

- [x] Responsive homepage.
- [x] Reusable header and footer.
- [x] Mobile navigation.
- [x] Approved brand identity.
- [x] Six featured agricultural commodities.
- [x] Centralised commodity data.
- [x] Reusable commodity cards.
- [x] Reusable scroll animation system.
- [x] Responsive browser verification.
- [x] Reduced-motion accessibility.
- [x] Homepage SEO metadata.
- [x] Production build verification.

### Outstanding work

- [ ] Backend enquiry integration.
- [ ] Full commodity catalogue.
- [ ] Individual commodity details pages.
- [ ] Confirm commercial specifications with buyers and suppliers.
- [ ] Measure production Core Web Vitals.

### About Us preparation

Route: `/about`. Implemented using the supplied desktop and mobile references.
Owner visual approval is recorded. The page reuses the shared layout, styling and
scroll reveals. It includes company identity, mission,
vision, values, operations, commodity focus, sourcing approach, quality and
transparency, market focus, partnership and contact sections. Avoid unverified
claims. Verify imagery against the approved references before implementation.

Owner-supplied identity for About Us

- Trading brand — Afro Commodities.
- Registered company — Bold Gab Ayomikun Investment Limited.
- RC number — 1084378.
- Address — BGAI Building, Onabisi Onabanjo Way, Ajebo Road, Mile 7, Odeda,
  Ogun State, Nigeria.

The page includes the hero and breadcrumbs, introduction, corporate identity, vision and
mission, values, operations, commodity focus, sourcing approach, quality and
transparency, domestic and international market focus, partnership opportunities
and contact and quotation calls to action. Reuse the shared footer. Keep
enquiry integrations and all other pages pending.

Update this document after completing each approved phase.

Status definitions:

- [ ] Pending
- [x] Completed
- [-] In progress
- [!] Blocked

## PHASE 1 — PROJECT FOUNDATION

- [ ] Inspect existing project.
- [ ] Verify Next.js configuration.
- [ ] Verify TypeScript configuration.
- [ ] Verify Tailwind CSS configuration.
- [ ] Establish project structure.
- [ ] Configure brand colours.
- [ ] Configure typography.
- [ ] Configure global styles.
- [ ] Configure company information.
- [ ] Configure navigation.
- [ ] Organise approved assets.
- [ ] Implement root layout.
- [ ] Implement public layout.
- [ ] Implement reusable header.
- [ ] Implement mobile navigation.
- [ ] Implement reusable footer.
- [ ] Implement reusable buttons.
- [ ] Implement reusable form controls.
- [ ] Verify responsive behaviour.

Completion requirement:

The shared website foundation renders correctly across desktop, tablet and mobile devices.

## PHASE 2 — HOMEPAGE

- [ ] Obtain approved homepage reference images.
- [ ] Hero section.
- [ ] Company introduction.
- [ ] Featured commodities.
- [ ] Services section.
- [ ] Why choose us.
- [ ] Sourcing process.
- [ ] Quality assurance section.
- [ ] Supplier invitation.
- [ ] Market insights preview.
- [ ] Frequently asked questions.
- [ ] Quotation call to action.
- [ ] Responsive verification.

Completion requirement:

The homepage matches the approved design and provides working navigation to implemented destinations.

## PHASE 3 — COMPANY AND SERVICES

- [x] About Us — visually approved by the owner.
- [x] Our Services — visually approved by the owner.
- [x] Commodity Sourcing — approved to proceed to the next page.
- [x] Quality Assurance — approved to proceed to the next page.
- [-] Export and Logistics — implemented, awaiting owner visual review.
- [ ] Responsive verification.

Our Services at `/services` uses the supplied desktop and mobile references,
shared layout and scroll reveals, six service cards, a trading process and
enquiry actions. Unique illustrative images live in `public/images/services/`.
Enquiry integration remains pending. Our Services has owner visual approval.
Quality Assurance has owner approval. Export and Logistics awaits review.

### Our Services verification

The production build, TypeScript, ESLint and existing responsive script passed.
Chrome checked 1440, 1280, 1024, 768, 390 and 360 px. All six cards opened and
closed with Enter, with readable content and updated expanded states. Layout
measurements found no horizontal overflow or overlapping cards. Initial layout
shift was zero in these runs. The browser reported no console errors.

The ten service images are stored in `public/images/services/`. SHA-256 checks
found no identical files within Services or against the homepage and About Us
image directories. This check detects identical files, not visually similar
images. The hero crop was adjusted after screenshot review. Illustrations do
not depict company staff, inventory or facilities.

Native disclosures remain usable without JavaScript. The shared motion system
supports reduced motion and visibility fallback. The disclosure transition
uses progressive CSS enhancement and falls back to native behaviour where
unsupported. Quotation and contact actions still show pending integration
messages. Owner visual approval has been recorded.

### Commodity Sourcing

Route `/sourcing` follows the supplied desktop and mobile references in
`public/assets/soucing-web.png` and `public/assets/soucing-mob.png`. It includes
the sourcing approach, five process steps, supplier and buyer requirements,
quality and sample coordination, and enquiry actions. Six distinct illustrative
assets are stored in `public/images/sourcing/`. Enquiry integration remains
pending. Quality Assurance has owner approval. Export and Logistics awaits review.

Sourcing review verified the five steps, shared header and footer, pending
enquiry notice, reduced motion and scroll reveal. Chrome passed at 1440, 1280,
1024, 768, 390 and 360 px without horizontal overflow or browser errors.
The registration number is absent from the page and shared layout. SHA-256
comparison found no identical files among the six sourcing assets or other
image directories. The check does not detect visually similar images.
Commodity Sourcing has owner approval to proceed.

### Quality Assurance preparation

The next page in sequence is `/quality-assurance`. The owner authorised
proceeding from Commodity Sourcing and supplied the desktop and mobile UI
references. Quality Assurance has been approved to proceed.

1. Review the references and select unique imagery under
   `public/images/quality-assurance/` for relevant sections.
2. Build the hero and breadcrumbs, quality commitment and buyer requirements.
3. Explain potential quality parameters, sampling and physical inspection,
   laboratory testing coordination, packaging and storage considerations, and
   traceability. Describe checks as arrangements agreed for each transaction.
4. Present the quality assurance process and sample and quotation actions using
   the shared pending enquiry controls until integrations are available.
5. Reuse the shared layout and scroll reveals, add metadata, and verify desktop
   and mobile layouts, keyboard access and reduced motion.

Do not claim an owned or certified laboratory, testing partnerships, equipment,
accreditation, results or guaranteed grades. Laboratory development remains a
future plan. Specifications and testing arrangements require confirmation.

The page uses the shared layout and scroll reveals, with unique illustrative
assets in `public/images/quality-assurance/`. Sample and quotation actions
show pending enquiry messages. Export and Logistics awaits owner visual review.

### Export and Logistics

Route `/export-logistics` uses the supplied Export Journey desktop and mobile
references. The page covers preparation, packaging, documentation, inland
transport, freight coordination, trade terms, the export process and
prospective markets. Unique illustrations live in
`public/images/export-logistics/`. Enquiries remain pending integration.
Owner approval is recorded when proceeding to the catalogue. No shipping partnerships, licences or
completed exports are claimed.

### Global shared layout correction

Removed route-specific header overrides and restored the homepage shared
presentation across all seven public routes. Active states and mobile
navigation were checked at 1440, 1280, 1024, 768, 390 and 360 pixels.
The browser reported no horizontal overflow or console errors. Comparison
screenshots are in `artifacts/shared-layout/` at 1440 and 390 pixels.
The shared navigation currently uses direct links and has no dropdown menus.
The production build and TypeScript checks passed.

## PHASE 4 — COMMODITY CATALOGUE

Scope includes all 12 approved commodities in the four categories
recorded in `context.md`, the listing at `/commodities` and dynamic
details at `/commodities/[slug]`. Route slugs are recorded in `pages.md`.
The listing is implemented using the supplied references and awaits owner
visual approval. The homepage View All action links to the listing. Individual
details remain inline until their routes are implemented and approved.

### Individual details preparation

Await explicit catalogue approval and the desktop and mobile Sesame Seeds
detail references before implementing `app/commodities/[slug]/page.tsx`.
Plan one shared template using the central commodity records, a product gallery,
overview, specification table, packaging and applications, pending quotation
and sample actions, and related commodities. Use unique images under
`public/images/commodities/details/[slug]/`. Add per-slug metadata and
canonical URLs using the confirmed site origin, static parameters and 404
handling. Unconfirmed commercial details require buyer and supplier
confirmation. Record general harvest and regional information only where
verified, with no implied supplier locations.

- [x] Commodity data structure.
- [x] Commodity categories.
- [x] Reusable commodity cards.
- [ ] Commodity listing page — implemented, awaiting visual approval.
- [x] Search functionality.
- [x] Category filtering.
- [ ] Dynamic commodity details.
- [ ] Dried hibiscus page.
- [ ] Sesame seeds page.
- [ ] Commodity image gallery.
- [ ] Technical specification tables.
- [ ] Related commodities.
- [ ] Quotation integration.
- [ ] Sample request integration.

## PHASE 5 — BUSINESS ENQUIRY INTERFACES

- [ ] Request a Quote.
- [ ] Request a Sample.
- [ ] Become a Supplier.
- [ ] Contact Us.
- [ ] Form validation.
- [ ] Error states.
- [ ] Loading states.
- [ ] Accessible input controls.
- [ ] Mobile form optimisation.

Do not simulate successful submissions before backend integration.

## PHASE 6 — BACKEND AND DATABASE

- [ ] PostgreSQL connection.
- [ ] Prisma configuration.
- [ ] Database schema.
- [ ] Enquiry persistence.
- [ ] Quotation request persistence.
- [ ] Sample request persistence.
- [ ] Supplier interest persistence.
- [ ] Server-side validation.
- [ ] Spam prevention.
- [ ] Email integration.
- [ ] Administrative notifications.
- [ ] Submission confirmation.
- [ ] Error handling.
- [ ] Integration testing.

## PHASE 7 — CONTENT AND LEGAL

- [ ] Market Insights.
- [ ] Article Details.
- [ ] FAQ.
- [ ] Privacy Policy.
- [ ] Terms and Conditions.
- [ ] Cookie Policy.
- [ ] Cookie preferences where required.
- [ ] Content verification.

## PHASE 8 — SEO AND PERFORMANCE

- [ ] Page metadata.
- [ ] Open Graph metadata.
- [ ] Sitemap.
- [ ] Robots configuration.
- [ ] Structured data.
- [ ] Image optimisation.
- [ ] Font optimisation.
- [ ] Accessibility audit.
- [ ] Performance testing.
- [ ] Broken link verification.
- [ ] Browser compatibility testing.

## PHASE 9 — PRODUCTION READINESS

- [ ] Verify company information.
- [ ] Verify contact details.
- [ ] Verify commodity information.
- [ ] Verify certificates before publication.
- [ ] Remove development fixtures.
- [ ] Verify production environment variables.
- [ ] Verify database configuration.
- [ ] Verify email delivery.
- [ ] Test all enquiry forms.
- [ ] Security review.
- [ ] Production build.
- [ ] Deployment configuration.
- [ ] Domain configuration.
- [ ] HTTPS verification.
- [ ] Backup configuration.
- [ ] Final acceptance testing.

## PHASE 10 — ADMINISTRATIVE PLATFORM

Future development.

- [ ] Secure administrator authentication.
- [ ] Role-based access control.
- [ ] Administrative dashboard.
- [ ] Buyer management.
- [ ] Supplier management.
- [ ] Enquiry management.
- [ ] Quotation management.
- [ ] Sample management.
- [ ] Commodity management.
- [ ] Media management.
- [ ] Article management.
- [ ] Audit history.

## PHASE 11 — COMMODITY OPERATIONS

Future development.

- [ ] Inventory management.
- [ ] Warehouse management.
- [ ] Commodity batch tracking.
- [ ] Procurement management.
- [ ] Quality inspection.
- [ ] Laboratory reports.
- [ ] Packaging management.
- [ ] Contract management.
- [ ] Shipment tracking.
- [ ] Export document management.
- [ ] Financial reporting.

## PHASE 12 — INTERNATIONAL TRADING PLATFORM

Future development.

- [ ] Buyer portal.
- [ ] Supplier portal.
- [ ] Purchase order management.
- [ ] Multi-currency quotations.
- [ ] International trade documentation.
- [ ] Commodity price intelligence.
- [ ] Supply chain traceability.
- [ ] Multilingual website.
- [ ] International business analytics.

## PHASE CONTROL

### Mandatory database-driven catalogue milestones

All milestones remain PENDING until implementation and verification are complete.
Schedule them within the approved backend and administrative phases.

- [ ] PENDING — Database architecture
- [ ] PENDING — Administrative authentication
- [ ] PENDING — Role-based access control
- [ ] PENDING — Commodity database models
- [ ] PENDING — Category management
- [ ] PENDING — Commodity management dashboard
- [ ] PENDING — Image upload and storage integration
- [ ] PENDING — Migration of initial commodity data
- [ ] PENDING — Dynamic public catalogue integration
- [ ] PENDING — Quotation management
- [ ] PENDING — Sample request management
- [ ] PENDING — Administrative audit history
- [ ] PENDING — End-to-end testing

The existing frontend catalogue is demonstration data. Backend technology
selection and implementation require explicit approval for the relevant phase.

Complete and verify each approved phase before proceeding to another.

Do not mark a phase as completed while required functionality remains unimplemented or unverified.

### About Us correction review

The shared header and footer disclosure corrections and nine unique
About Us section images are implemented. The registration number remains in
the Corporate Identity box and central configuration. Responsive and build
verification are recorded with the completion report. About Us remains
approved by the owner. No subsequent page is approved by this work.

The nine About Us sections use ten generated assets, including a distinct
mobile introduction image. The existing homepage still uses its hero image
in the contact CTA. Review that pre-existing duplication separately before
changing the approved homepage.

Before publication, obtain Nigerian legal advice on whether the website is an
official publication under CAMA section 729(1)(c) and where the registered
name and number must appear. The current design places the number only in the
About Us Corporate Identity box. See the [CAMA text](https://neiti.gov.ng/cms/wp-content/uploads/2023/01/Companies-and-Allied-Matters-Act-2020-CAMA-1.pdf#page=376).
