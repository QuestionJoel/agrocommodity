<!-- pages.md -->

# AFRO COMMODITIES — WEBSITE PAGE REQUIREMENTS

All public-facing pages inherit the shared header and footer from the root
layout. UI references govern main content only. Page styles must not alter
shared navigation, branding or footer presentation.

## PAGE 01 — HOMEPAGE

Route: /

Purpose:

Introduce the company and convert visitors into prospective buyers and suppliers.

Sections:

1. Header and navigation.
2. Hero section.
3. Company introduction.
4. Featured commodities.
5. Why choose Afro Commodities.
6. Our services.
7. How our sourcing process works.
8. Quality assurance.
9. International trade enquiries.
10. Become a supplier.
11. Latest market insights.
12. Frequently asked questions.
13. Request a quotation.
14. Footer.

Primary actions:

- Explore Commodities.
- Request a Quote.
- Become a Supplier.
- Contact Us.

Implementation note:

Make the homepage visually impressive, professional and suitable for international buyers. Use approved agricultural photography and avoid unsupported business statistics.

The featured section shows Sesame Seeds, Dried Hibiscus, Raw Cashew Nuts,
Dried Ginger, Soybeans and Cocoa Beans in this order. Each card includes
an illustrative product image, category, short description, sourcing
availability statement and View Details action. View All Commodities links
to the catalogue. Use inline details until individual routes are approved
and implemented.

---

## PAGE 02 — ABOUT US

Route: /about

Sections:

- Page hero.
- Company introduction.
- Our story.
- Vision and mission.
- Core values.
- Business operations.
- Our approach.
- Leadership where approved.
- Contact call to action.

Implementation note:

Explain the relationship between Afro Commodities and Bold Gab Ayomikun Investment Limited.

The implemented `/about` page includes breadcrumbs, corporate identity,
vision and mission, values, operations, commodity focus, sourcing approach,
quality and transparency, market focus, partnership opportunities and contact
and quotation actions. Enquiry actions retain their pending states. The
desktop and mobile references are in `public/assets/about-web.png` and
`public/assets/about-mob.png`. The owner has visually approved the page.

---

## PAGE 03 — OUR COMMODITIES

Route: /commodities

Sections:

- Page hero.
- Commodity search.
- Category filters.
- Commodity grid.
- Custom sourcing enquiry.
- Request quotation section.

The approved catalogue contains 12 commodities.

| Category | Commodities |
| --- | --- |
| Oilseeds and Nuts | Sesame Seeds, Raw Cashew Nuts, Shea Nuts |
| Spices and Botanicals | Dried Hibiscus, Dried Ginger, Turmeric |
| Grains and Legumes | Soybeans, Maize, Groundnuts |
| Industrial Agricultural Commodities | Cocoa Beans, Gum Arabic, Palm Kernel Shells |

Implementation note:

Build a reusable data-driven commodity catalogue. Only show approved published commodities.
The listing uses the supplied desktop and mobile references, shared cards,
search and category filters. View Details expands a summary until the
individual page phase is approved. Custom sourcing and quality links lead
to the existing pages. Quotation enquiries remain pending integration.

Catalogue imagery is illustrative and unique to `public/images/catalogue/`.
The image generation prompt used premium photorealistic Nigerian agricultural
commodity editorial photography, natural warm daylight, accurate botanical
texture, restrained earthy colours, and no text, logos or watermark.
Subjects were sesame seeds, raw in-shell cashews, shea nuts, dried hibiscus
calyces, dried ginger, turmeric, soybeans, maize, groundnuts, cocoa beans,
gum arabic and palm kernel shells. Separate wide scenes depict a commodity
still life for the hero and farmland at sunrise for the quotation banner.

---

## PAGE 04 — COMMODITY DETAILS

Route: /commodities/[slug]

Expected routes for the approved future phase

- /commodities/sesame-seeds
- /commodities/dried-hibiscus
- /commodities/raw-cashew-nuts
- /commodities/dried-ginger
- /commodities/soybeans
- /commodities/cocoa-beans
- /commodities/shea-nuts
- /commodities/turmeric
- /commodities/maize
- /commodities/groundnuts
- /commodities/gum-arabic
- /commodities/palm-kernel-shells

Sections:

- Breadcrumbs.
- Product image gallery.
- Commodity title.
- Product description.
- Scientific name where applicable and confirmed.
- Country of origin.
- Technical specifications.
- Grades and varieties.
- Packaging options.
- Minimum order quantity and supply availability, subject to confirmation.
- Industrial applications.
- Quality assurance.
- Request quotation.
- Request sample.
- Related commodities.

Implementation note:

Use one dynamic page template for all commodities. Missing commercial details should be omitted or identified as available upon enquiry.

---

## PAGE 05 — OUR SERVICES

Route: /services

Sections:

- Commodity brokerage.
- Agricultural sourcing.
- Supplier coordination.
- Sample coordination.
- Quality inspection coordination.
- Export preparation.
- Logistics coordination.
- Business enquiries.

Implementation note:

Distinguish existing services from planned capabilities.

The implemented page follows the supplied `public/assets/oursevice-web.png`
and `public/assets/oursevice-mb.png` references. It presents six service
offerings: Commodity Sourcing, Quality Assurance, Export and Logistics,
Market Access, Supplier Partnerships and Buyer Support. Each has expandable
details. The page also includes a trading process and enquiry calls to action.
Use distinct illustrative images in `public/images/services/`; do not imply
they depict company inventory, staff or completed shipments. Enquiry actions
remain pending backend integration. The owner has yet to approve the design.

Each service uses a native disclosure with a keyboard accessible summary.
Expanded details stay on the page and expose their state to assistive
technology. Supporting images are illustrative and stored in
`public/images/services/`. See `roadmap.md` for verification results and
limitations.

---

## PAGE 06 — COMMODITY SOURCING

Route: /sourcing

Sections:

- Sourcing introduction.
- Buyer requirements.
- Supplier identification.
- Commodity specification review.
- Sample coordination.
- Commercial negotiation.
- Delivery coordination.
- Sourcing request form.

Implementation note:

Explain the sourcing process clearly for first-time international buyers.

The implemented `/sourcing` page follows `public/assets/soucing-web.png` and
`public/assets/soucing-mob.png`. It includes a five-step process, supplier
coordination, buyer requirements, quality and sample coordination, and enquiry
actions. Images in `public/images/sourcing/` are illustrative. Enquiry submission
remains pending integration. The owner has yet to approve the page design.

---

## PAGE 07 — QUALITY ASSURANCE

Route: /quality-assurance

Sections:

- Quality commitment.
- Commodity specifications.
- Sampling procedures.
- Moisture testing.
- Foreign matter inspection.
- Laboratory testing coordination.
- Packaging inspection.
- Traceability.
- Documentation.

Implementation note:

Describe actual processes and proposed standards accurately. Do not claim ownership of an operational laboratory unless confirmed.

The implemented `/quality-assurance` page follows `public/assets/q-web.png`
and `public/assets/q-mb.png`. It covers quality commitment, five potential
quality parameters, sampling, physical inspection, laboratory coordination,
packaging and storage, traceability, buyer requirements and a six-step process.
Sample and quotation actions show pending enquiry messages. Use unique
illustrative assets in `public/images/quality-assurance/`. Testing arrangements
and specifications require confirmation. Owner visual review remains pending.

---

## PAGE 08 — EXPORT AND LOGISTICS

Route: /export-logistics

Sections:

- Export process.
- Commodity preparation.
- Packaging.
- Documentation coordination.
- Freight coordination.
- Shipping arrangements.
- Delivery enquiries.

Implementation note:

Do not display unverified export licences, shipping partnerships or completed shipments.

The implemented `/export-logistics` page follows
`public/assets/Afro Commodities Export Journey-2.png` and the mobile reference
`public/assets/Afro Commodities Export Journey-1.png`. It covers preparation,
packaging and storage, documentation, inland transport, freight coordination,
trade terms, the export process and prospective markets. Quotation and contact
actions retain their pending enquiry messages. Illustrative images are stored
in `public/images/export-logistics/`. Owner visual review remains pending.

---

## PAGE 09 — BECOME A SUPPLIER

Route: /become-a-supplier

Target users:

- Farmers.
- Agricultural cooperatives.
- Commodity aggregators.
- Commodity merchants.
- Agricultural processors.

Form fields:

- Full name.
- Business name.
- Supplier type.
- Email address.
- Telephone number.
- WhatsApp number.
- Country.
- State.
- Local government area.
- Commodity supplied.
- Available quantity.
- Unit of measurement.
- Supply frequency.
- Storage location.
- Additional information.
- Privacy acknowledgement.

Implementation note:

Create a simple mobile-friendly supplier interest form. Submission must not imply automatic supplier approval.

---

## PAGE 10 — REQUEST A QUOTE

Route: /request-quote

Form fields:

- Full name.
- Company name.
- Business email.
- Telephone number.
- WhatsApp number.
- Country.
- Commodity.
- Commodity grade.
- Required quantity.
- Unit of measurement.
- Packaging requirements.
- Destination country.
- Destination port.
- Preferred Incoterm.
- Expected delivery date.
- Additional specifications.
- Privacy acknowledgement.

Preferred Incoterm options:

- EXW
- FCA
- FOB
- CFR
- CIF
- DAP
- To be discussed

Implementation note:

Allow commodity selection to be prefilled from a commodity details page.

Example:

/request-quote?commodity=sesame-seeds

A quotation request is an enquiry and does not create a binding purchase contract.

---

## PAGE 11 — REQUEST A SAMPLE

Route: /request-sample

Form fields:

- Full name.
- Company name.
- Email address.
- Telephone number.
- Country.
- Commodity.
- Required grade.
- Sample quantity.
- Intended application.
- Delivery location.
- Additional requirements.
- Privacy acknowledgement.

Implementation note:

Sample availability, charges and delivery arrangements must remain subject to confirmation.

---

## PAGE 12 — MARKET INSIGHTS

Route: /market-insights

Sections:

- Featured article.
- Latest articles.
- Category filters.
- Agricultural news.
- Commodity insights.
- Export education.
- Market analysis.
- Pagination.

Implementation note:

Do not fabricate market prices or publish automatically generated news as verified information.

---

## PAGE 13 — ARTICLE DETAILS

Route: /market-insights/[slug]

Sections:

- Article title.
- Author where provided.
- Publication date.
- Featured image.
- Article content.
- References.
- Related articles.
- Share options.

Implementation note:

Use a reusable article template with accessible typography.

---

## PAGE 14 — FREQUENTLY ASKED QUESTIONS

Route: /faq

Categories:

- General enquiries.
- Commodity sourcing.
- Pricing.
- Minimum order quantities.
- Quality assurance.
- Samples.
- Packaging.
- Shipping.
- Payment.
- Supplier registration.

Implementation note:

Use accessible accordion components and verified answers.

---

## PAGE 15 — CONTACT US

Route: /contact

Sections:

- Contact introduction.
- Company contact information.
- Office location.
- Business hours where confirmed.
- WhatsApp contact.
- General enquiry form.
- Map where approved.

Form fields:

- Full name.
- Email address.
- Telephone number.
- Company name.
- Country.
- Enquiry category.
- Subject.
- Message.
- Privacy acknowledgement.

Implementation note:

Use centralised company contact configuration. Hide unavailable contact methods.

---

## PAGE 16 — PRIVACY POLICY

Route: /privacy-policy

Cover:

- Personal information collected.
- Purpose of collection.
- Data processing.
- Data retention.
- Information sharing.
- International transfers where applicable.
- User rights.
- Contact information.

Use approved legal content.

---

## PAGE 17 — TERMS AND CONDITIONS

Route: /terms

Cover:

- Website usage.
- Business enquiries.
- Quotations.
- Product information.
- Sample requests.
- Commercial agreements.
- Intellectual property.
- Liability.
- Dispute resolution.

Use approved legal content.

---

## PAGE 18 — COOKIE POLICY

Route: /cookie-policy

Cover:

- Cookies used.
- Purpose.
- Essential cookies.
- Optional analytics.
- User preferences.
- Cookie management.

The published policy must reflect the actual cookies used by the website.

### About Us design corrections

Use the shared simplified header and footer. Show the registered company,
trading brand, RC number and registered address in the Corporate Identity
box. Keep the registration number in central configuration and out of other
visible sections unless legally required.

Use distinct About Us images under `public/images/about/` for the hero,
introduction, operations, commodity focus, sourcing, quality, markets,
partnerships and final CTA. Disclose illustrative imagery. Preserve the
existing layout, responsive behaviour, scroll reveals and enquiry states.

### Future administrative pages

The following pages are pending their approved administrative phase

- Admin dashboard
- Commodity management
- Add commodity
- Edit commodity
- Category management
- Product image management
- Commodity preview
- Publication management
- Quotation management
- Sample request management

These requirements do not authorise implementation during the current phase.
Every public page must inherit the shared header and footer.


