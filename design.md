<!-- design.md -->

# AFRO COMMODITIES — DESIGN SYSTEM

## 1. Design Direction

Create a premium, modern agricultural commodity trading website with a strong African identity and international business appeal.

The website should feel professional, established, trustworthy, welcoming and commercially credible.

The visual identity should combine:

- Agricultural landscapes.
- Natural colours.
- Premium gold accents.
- Deep forest green.
- Clean typography.
- High-quality commodity photography.
- Generous white space.
- Professional corporate layouts.

## 2. Brand Colours

### Primary Colours

| Name | HEX | Usage |
|---|---|---|
| Forest Green | #0B3D2E | Header, footer, primary sections |
| Brand Green | #146B45 | Primary buttons and highlights |
| Agricultural Green | #238653 | Icons and active states |
| Premium Gold | #D6A32D | Brand accents |
| Light Gold | #F3D585 | Decorative highlights |
| Dark Gold | #92670D | Accessible gold text |

### Neutral Colours

| Name | HEX | Usage |
|---|---|---|
| White | #FFFFFF | Main backgrounds |
| Warm White | #FAF9F5 | Alternate sections |
| Light Green | #EDF6F0 | Highlighted sections |
| Cream | #FCF7EA | Commodity sections |
| Dark Text | #17271F | Headings |
| Body Text | #46554D | Paragraphs |
| Muted Text | #637168 | Supporting information |
| Border | #DDE6DF | Borders and dividers |

### Status Colours

| Name | HEX |
|---|---|
| Success | #167747 |
| Warning | #A66A00 |
| Error | #C53535 |
| Information | #1769AA |

Maintain accessible contrast for all text and controls.

## 3. Typography

### Heading Font

Preferred font:

- Playfair Display

Use for:

- Hero headings.
- Major section headings.
- Brand statements.
- Editorial headings.

### Body Font

Preferred font:

- Manrope

Use for:

- Navigation.
- Paragraphs.
- Buttons.
- Forms.
- Commodity specifications.
- Supporting information.

Use next/font where appropriate.

### Typography Scale

| Element | Desktop | Mobile |
|---|---|---|
| Hero Heading | 64–76px | 36–44px |
| Page Heading | 48–56px | 32–38px |
| Section Heading | 36–48px | 28–34px |
| Card Heading | 20–24px | 18–22px |
| Body Text | 16–18px | 15–16px |
| Button Text | 15–16px | 14–16px |
| Supporting Text | 13–14px | 12–14px |

## 4. Layout

Maximum content width:

- 1320px

Horizontal page padding:

- Large desktop: 64px
- Desktop: 48px
- Tablet: 32px
- Mobile: 20px
- Small mobile: 16px

Section vertical spacing:

- Desktop: 88–112px
- Tablet: 64–80px
- Mobile: 48–64px

Use consistent alignment throughout the website.

## 5. Header

The website should use a reusable header.

### Desktop Header

- Company logo on the left.
- Main navigation in the centre.
- Request a Quote button on the right.
- Optional contact information bar.
- Sticky navigation where appropriate.
- Clean white background.
- Subtle bottom border.

### Navigation

- Home
- About Us
- Commodities
- Services
- Quality Assurance
- Market Insights
- Contact Us

### Mobile Header

- Company logo on the left.
- Hamburger menu on the right.
- Accessible navigation drawer.
- Clearly visible quotation button.
- Expandable submenu items.
- Close menu control.

## 6. Hero Section

The homepage hero should include:

- High-quality agricultural photography.
- Nigerian or African agricultural landscapes.
- Clear headline.
- Short supporting paragraph.
- Primary call-to-action button.
- Secondary call-to-action button.
- Appropriate contrast overlay.

Proposed headline:

"Connecting African Agriculture to Global Markets."

Primary button:

"Explore Commodities"

Secondary button:

"Request a Quote"

Avoid excessive decorative elements.

## 7. Buttons

### Primary Button

- Background: #146B45
- Text: #FFFFFF
- Hover background: #0B3D2E
- Border radius: 8px
- Minimum height: 48px

### Secondary Button

- Transparent or white background.
- Green border.
- Green text.
- Light green hover background.

### Gold Button

- Background: #D6A32D
- Text: #17271F
- Darker gold hover state.

### General Rules

- Include visible focus states.
- Use consistent icon alignment.
- Support loading and disabled states.
- Maintain comfortable touch targets.
- Use subtle transitions.

## 8. Commodity Cards

The homepage displays six featured cards in the approved order. Use three
columns on desktop, two on tablet and on wider mobile screens, and one on
small screens where readability requires it. Keep image aspect ratios,
spacing, typography, borders and action alignment consistent.

Each card includes its category, name, short description, the statement
“Available for sourcing upon request.” and a View Details action. The
View All Commodities action sits below the grid. Until the catalogue and
detail routes are approved and implemented, show useful inline details
and a clear pending notice for the catalogue.

Use accurate, high-quality product imagery stored under
`public/images/commodities/` and rendered with Next.js Image. Identify
illustrative images as such and never imply they depict company inventory.

Each commodity card should support:

- Commodity photograph.
- Commodity name.
- Short description.
- Country of origin where verified.
- Commodity category.
- View Details link.
- Request Quote action.

Design:

- White background.
- Rounded corners.
- Subtle border.
- Soft shadow.
- Consistent image aspect ratio.
- Gentle hover elevation.
- Minimal visual clutter.

Desktop grid:

- 3 or 4 columns.

Tablet grid:

- 2 columns.

Mobile grid:

- 1 column or an approved compact layout.

## 9. Commodity Details Page

Include:

- Commodity title.
- High-quality product gallery.
- Product description.
- Available grades where confirmed.
- Technical specifications.
- Packaging information.
- Origin information.
- Quality assurance information.
- Request a Quote button.
- Request a Sample button.
- Related commodities.

Technical information should use readable tables or structured rows.

## 10. Photography Direction

Preferred photography:

- African farmers.
- Nigerian agricultural farms.
- Hibiscus flowers.
- Dried hibiscus.
- Sesame seeds.
- Commodity sacks.
- Agricultural produce.
- Quality inspection.
- Warehouses.
- Shipping containers.
- Agricultural processing.
- International logistics.

Use natural lighting and realistic colours.

Avoid:

- Cartoon-style corporate photography.
- Artificial-looking agricultural produce.
- Excessively saturated images.
- Low-resolution images.
- Irrelevant office photographs.
- Visible third-party watermarks.

## 11. Icons

Use Lucide React for standard interface icons.

Use custom SVG icons where necessary.

Icons should:

- Have consistent stroke width.
- Match the brand colours.
- Remain visually simple.
- Support accessible labels.
- Communicate a clear purpose.

## 12. Forms

Forms should use:

- White backgrounds.
- Visible field labels.
- Clear placeholders.
- Light neutral borders.
- Green focus indicators.
- Rounded corners.
- Helpful validation messages.
- Adequate vertical spacing.

Use two-column layouts on desktop where appropriate.

Use single-column layouts on mobile.

## 13. Footer

The footer should be reusable across all public pages.

Background:

#0B3D2E

Content:

- Company logo.
- Short company description.
- Quick links.
- Commodities.
- Services.
- Contact information.
- Social media links where available.
- Legal links.
- Copyright information.

Use gold accents and light text.

Mobile footer sections should stack vertically.

## 14. Animation

Use subtle animations for:

- Button hover states.
- Card hover states.
- Navigation transitions.
- Dropdowns.
- Mobile menus.
- Image transitions.

Preferred duration:

150–300ms.

Respect reduced-motion accessibility preferences.

Avoid unnecessary animation libraries.

## 15. Design Restrictions

Avoid:

- Excessive gradients.
- Excessive glassmorphism.
- Neon colours.
- Unnecessary floating elements.
- Oversized rounded containers.
- Excessive shadows.
- Generic dashboard-style public pages.
- Inconsistent spacing.
- Unnecessary carousels.
- Unapproved dark mode.
- Excessive use of gold.

## 16. Reference Image Rule

When a desktop or mobile reference image is supplied, treat it as the primary visual reference for that page.

Match the approved:

- Layout.
- Typography.
- Colours.
- Spacing.
- Image positioning.
- Component proportions.
- Responsive behaviour.

Preserve existing business logic during visual implementation.

## Scroll Animations and Motion Design

Use the shared `ScrollReveal` component for public-page reveals. Its variants
are fade-in, fade-up, fade-down, fade-left, fade-right and zoom-in. The default
duration is 700ms, with a 0.15 intersection threshold and a 24px movement.
Use `staggerIndex` and `stagger` for sequential reveals, typically 100ms apart.
Transitions use cubic-bezier(0.22, 1, 0.36, 1) and normally run once per visit.

On mobile, horizontal variants become 16px vertical reveals, durations are
capped at 550ms and stagger intervals at 40ms. Hero entrances keep text and
actions immediately readable. Hover elevation and image scaling apply only
on hover-capable devices.

Respect reduced motion and print preferences. Disable smooth scrolling and
non-essential transitions for reduced motion. Server-rendered content is
visible without JavaScript, focused content is immediately visible, and
waiting reveals have a CSS visibility fallback. Preserve keyboard navigation.

Use opacity and transforms only for reveals. Avoid scroll hijacking, parallax,
layout-dimension animation and additional animation libraries. Reuse
`components/ui/scroll-reveal.tsx` and the global styles for future pages.

## Unique Page Imagery Policy

Use unique, purpose-specific photography or illustrations for each page and
major content section. Do not duplicate images by cropping, mirroring,
recolouring or renaming them. Store images in page-specific directories such
as `public/images/about/`. The official logo, favicon, brand icons, standard
interface icons and approved decorative brand elements may be shared.

Optimise images for their display size, use WebP and Next.js Image where
appropriate, and supply responsive sizes and meaningful alternative text where
needed. Disclose illustrative imagery and avoid implying it depicts actual
company staff, facilities, inventory, customers or partnerships.

The shared header contains the logo, navigation, quotation action and mobile
menu control. Keep the parent company name, registered address and registration
number out of the header. Display the registration number only in the About Us
Corporate Identity box, subject to any legally required disclosures. Keep the
footer company identification and address without the registration number.


## Global Header and Footer Design System

### Design Authority

The approved homepage header and footer are the
authoritative visual references for Afro Commodities.

All public-facing pages must maintain identical
header and footer designs.

### Shared Header

Preserve the approved:

- Official Afro Commodities logo.
- Brand colours.
- Navigation links and their order.
- Dropdown menus.
- Request a Quotation button.
- Header height and spacing.
- Typography.
- Sticky navigation behaviour.
- Hover effects.
- Mobile navigation.

The header must not display:

- Parent company name.
- Company registration number.
- Registered office address.

### Shared Footer

Preserve the approved:

- Official logo.
- Company description.
- Parent company identification.
- Navigation links.
- Commodity links.
- Verified contact information.
- Legal links.
- Copyright information.
- Responsive layout.
- Scroll-reveal animations.

The company registration number must not appear
in the footer.

### Visual Consistency

Header and footer appearance must remain consistent
across all public-facing pages at equivalent viewport
widths.

Page-specific styles must be scoped to the main
content area.

### UI Reference Images

Generated desktop and mobile reference images are
design references for the main page content only.

Any header or footer appearing in a reference image
must be ignored.

The approved shared header and footer must always
take precedence.

### Responsive Verification

Verify consistency at:

- 1440px
- 1280px
- 1024px
- 768px
- 390px
- 360px

### Shared layout correction

The homepage header and footer remain the visual authority. Their shared
styles in `app/globals.css` control branding, spacing, navigation and responsive
behaviour. Page styles must stay within main content and must not target the
shared layout, including through `body:has(...)`. Only active navigation
changes with the route. Reference image headers and footers are ignored.

### Dynamic commodity detail design

Use one reusable detail template for every commodity and render product
information dynamically. Galleries must support variable image counts and
specification tables variable parameters. Optional sections must handle missing
data gracefully. All public pages inherit the approved shared header and footer.
Future admin forms must support all commodity information displayed publicly.
