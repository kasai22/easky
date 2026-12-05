# eaSKy Technology Studio — website

Marketing website for **eaSKy Technology Studio**, a founder-led web design and development practice.

Built with Next.js 16 (App Router, Cache Components), React 19, strict TypeScript, Tailwind CSS 4, Motion, React Hook Form and Zod. Hosted on Vercel.

---

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in what you have
npm run dev                  # http://localhost:3000
```

| Script              | What it does                                         |
| ------------------- | ---------------------------------------------------- |
| `npm run dev`       | Local development server                             |
| `npm run build`     | Production build (also type-checks)                  |
| `npm start`         | Serve the production build                           |
| `npm run lint`      | ESLint (Next.js core-web-vitals + TypeScript rules)  |
| `npm run typecheck` | Generate route types, then `tsc --noEmit`            |

Run `npm run lint`, `npm run typecheck` and `npm run build` before every deploy.

---

## Routes

| Route                       | Purpose                                                   |
| --------------------------- | --------------------------------------------------------- |
| `/`                         | Home: hero, problems, solutions, work, process, FAQ       |
| `/services`                 | Services overview, comparison, engagement models          |
| `/services/web-design`      | Web design service, interactive website anatomy           |
| `/services/web-development` | Web development service, interactive architecture         |
| `/work`                     | Filterable portfolio                                      |
| `/work/[slug]`              | Case study (generated from `src/data/projects.ts`)        |
| `/about` · `/process`       | Studio, founder and delivery process                      |
| `/contact` · `/thank-you`   | Enquiry form and confirmation (`noindex`)                 |
| `/privacy` · `/terms`       | Legal pages: **review before launch**                     |
| `/sitemap.xml` · `/robots.txt` · `/opengraph-image` | Generated metadata routes         |

Unknown routes, and case studies that are unpublished, return a real `404` (see `src/proxy.ts`).

---

## Project structure

```
src/
  app/                 Routes, metadata routes, API route (api/contact)
  components/
    animations/        Site-wide effects (scroll reveal, analytics listeners)
    forms/             Contact form
    infographics/      Interactive diagrams (stage explorer, anatomy, timelines …)
    layout/            Section, page hero, breadcrumbs, JSON-LD, legal shell
    brand/             BrandLogo — the single logo component
    navigation/        Navbar, mobile menu, logo link
    portfolio/         Project card, cover, filterable grid
    sections/          Page sections (home, FAQ, final CTA, method rows)
    ui/                Buttons, badges, accordion
  config/site.ts       Business identity and contact configuration
  config/brand.ts      Brand colours and logo asset paths
  data/                All editable content (services, projects, FAQs, process …)
  lib/                 Validation, email, rate limit, analytics, metadata helpers
  types/               Content and project models
```

---

## Brand

**eaSKy Technology Studio** — wordmark **eaSKy**, tagline **TECHNOLOGY STUDIO**.

### Logo

The supplied transparent logo is the single source of truth. It is never redrawn, recoloured, stretched or cropped.

| File | Purpose |
| --- | --- |
| `public/branding/easky-logo-original.png` | The supplied file, unmodified |
| `public/branding/easky-logo-transparent.png` | Primary logo used on the site: the original trimmed to the artwork's edges (transparent margin removed only) |
| `public/branding/easky-monogram.png` | The blue **SK** signature isolated from the logo; source for app icons |
| `src/app/favicon.ico` · `icon.png` · `apple-icon.png` | Browser favicon (16/32/48), 192px icon, Apple touch icon |
| `public/branding/icon-192.png` · `icon-512.png` · `icon-maskable-512.png` | Web manifest icons (`src/app/manifest.ts`) |

Always render the logo through `<BrandLogo />` (`src/components/brand/brand-logo.tsx`), or `<Logo />` for the linked version. Sizes: `sm` (32px), `md` (32→40px), `lg` (48→56px) tall; width follows the aspect ratio.

The logo's navy lettering needs a light surface. The header, the mobile-menu bar and the footer are light for this reason. If the logo must appear on a dark section, use `<BrandLogo surface="dark" />`, which places it on a white clear-space field. Do not invent a reversed (white) logo; one needs approval first.

### Colour

| Token | Value | Role |
| --- | --- | --- |
| Primary Navy (`ink`, `night`) | `#071A33` | Text, dark sections — the foundation |
| Brand Blue (`accent`) | `#155EEF` | CTAs, links, active and focus states |
| Secondary Blue (`accent-deep`) | `#315DB5` | Hover / pressed state of Brand Blue |
| Slate Grey (`brand-slate`) | `#687587` | Logo tagline colour; rules and large text |
| Slate text (`muted`) | `#5F6C7E` | Small secondary text (AA 5.1:1; `#687587` is 4.4:1) |
| Light Background (`canvas`) | `#F7F9FC` | Page background |
| White | `#FFFFFF` | Cards, footer, header field |

Tokens live in `src/app/globals.css` (`@theme`) and are mirrored in `src/config/brand.ts` for metadata, the manifest, the OG image and emails. Keep Brand Blue for interactive and key elements only; navy carries the identity.

---

## Editing content

All copy lives in typed files under `src/data/` and `src/config/`. TypeScript flags a missing or wrong field when you build.

### Business details: `src/config/site.ts` + environment

Name, descriptor, tagline and founder details are in `site.ts`. Contact routes come from environment variables, so nothing is shown until it is real:

- `NEXT_PUBLIC_BUSINESS_EMAIL`, `NEXT_PUBLIC_BUSINESS_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER`
- `NEXT_PUBLIC_SOCIAL_LINKEDIN` / `_GITHUB` / `_INSTAGRAM` / `_X`
- `NEXT_PUBLIC_RESPONSE_WINDOW`, e.g. `two business days`

An unset value hides its link, footer icon or sentence everywhere.

### Services: `src/data/services.ts`

- `servicePillars`: the two services, capabilities and outcomes.
- `designWorkflow`, `developmentLayers`, `deliveryBridge`: the stages shown in the interactive diagrams.
- `engagementModels`, `projectTypes`, `outOfScope`: services overview page.

Page-specific copy (method rows, deliverables, QA table) is in the page files under `src/app/services/`.

### Other content

| File                     | Content                                                          |
| ------------------------ | ---------------------------------------------------------------- |
| `src/data/problems.ts`   | Six business problems on the home page                           |
| `src/data/process.ts`    | Six delivery stages (home timeline and `/process`)               |
| `src/data/faqs.ts`       | FAQs; `locations` decides which pages show each one              |
| `src/data/technology.ts` | Technology ecosystem layers                                      |
| `src/data/navigation.ts` | Main and footer navigation                                       |

### Adding a project: `src/data/projects.ts`

1. Copy an existing entry and give it a unique `slug`. The slug becomes the URL `/work/<slug>`.
2. Set the **attribution** honestly:
   - `relationship`: one of `independent`, `client-project`, `founder-project`, `professional-contribution` or `concept`.
   - `attribution`: the visible label, e.g. `Delivered at ONDL · Product Owner & UX Designer`.
   - Employer or team work must use `professional-contribution` and state the role.
3. Fill in only the narrative fields you can support. Every optional section (problem, objectives, IA, workflow, before/after, features, outcomes, reflection …) is hidden when empty.
4. **Outcomes:**
   - Every outcome needs a `source` saying where the claim comes from and how it was measured.
   - Never add a number you cannot back up. Use `kind: "qualitative"` or `"delivery-status"` instead.
5. **Screenshots:**
   - Add approved images to `public/work/<slug>/` and list them in `screenshots` with `src`, `alt`, `width` and `height`.
   - The first screenshot becomes the cover.
   - Without screenshots, a schematic cover is drawn, labelled "Schematic · not a screenshot".
6. **Publishing controls:**
   - `published: true` makes the project public.
   - `permissionStatus`: `approved`, `needs-approval` or `do-not-publish`. `do-not-publish` hides the project everywhere, including previews.
   - `verification`: `verified`, `portfolio-sourced` or `pending`.
   - `featured: true` plus `order` place it on the home page.
   - `editorialNotes` are for you only and are never rendered.

To preview drafts, set `NEXT_PUBLIC_SHOW_DRAFTS=true`, on a preview deployment only. Drafts then appear with a "Draft" badge, and robots.txt blocks all crawling.

---

## Contact form and email

The form validates with one Zod schema (`src/lib/validations.ts`), shared by the browser and the server. `POST /api/contact` checks the following, in order:

1. Same-origin request (`403`) and JSON content type (`415`)
2. Rate limit of 5 requests per 10 minutes per IP (`429`)
3. Body size up to 20 KB (`413`)
4. Schema validation (`400` with field errors)
5. Hidden honeypot field and minimum fill time: silently discarded
6. Delivery through `src/lib/email.ts`: `502` or `503` on failure

The visitor is redirected to `/thank-you` **only** after the server confirms delivery.

### Configure Resend

1. Create a Resend account and verify your sending domain.
2. Set these variables (server-only, never prefixed `NEXT_PUBLIC_`):

```
EMAIL_PROVIDER=resend
RESEND_API_KEY=re_...
CONTACT_EMAIL_TO=you@yourdomain.com
CONTACT_EMAIL_FROM="eaSKy Technology Studio <enquiries@yourdomain.com>"
CONTACT_SEND_ACKNOWLEDGEMENT=false   # true sends the visitor a short receipt
```

Without a provider:

- **Development** prints enquiries to the terminal and continues to `/thank-you`.
- **Production** answers "temporarily unavailable". It never shows a false success.

To add another provider, implement the `EmailProvider` interface in `src/lib/email.ts`.

> **Rate limiting note:** the limiter is in memory, per server instance. On Vercel it gives best-effort protection. For strict limits, back it with a shared store such as Upstash Redis or Vercel KV.

---

## Analytics

Events are provider-neutral. They are pushed to `window.dataLayer` and dispatched as a `sk:analytics` DOM event (`src/lib/analytics.ts`):

- `page_view`, `service_page_view`, `case_study_view`
- `primary_cta_click`, `secondary_cta_click`, `project_card_click`, `case_study_live_link`, `email_click`
- `contact_form_start`, `contact_form_submit`, `contact_form_success`, `contact_form_error`

Event properties never include enquiry content, names, emails or phone numbers.

To connect an analytics provider:

1. Load its script in `src/app/layout.tsx`, or use Google Tag Manager, which reads `dataLayer` directly.
2. Name the provider in `/privacy`, and add a consent banner if it sets cookies.

Links and buttons opt in to tracking with `trackAttrs(event, props)` or the `track` prop on `ButtonLink`.

---

## SEO

- **Per-page metadata:** `createPageMetadata()` in `src/lib/metadata.ts` sets the title, description, canonical, Open Graph, Twitter card and robots.
- **Structured data:**
  - `ProfessionalService` and `WebSite` site-wide.
  - `BreadcrumbList` on inner pages, `FAQPage` where FAQs render, `CreativeWork` on case studies.
  - No address, ratings or reviews are claimed.
- **Generated files:** `sitemap.xml` (published projects only), `robots.txt` (blocks everything on previews and draft builds), `manifest.webmanifest`, and a generated OG image showing the brand logo.
- **Organisation data:** `name` is "eaSKy Technology Studio", `alternateName` "eaSKy", `logo` the primary logo PNG.
- **Canonical domain:** set `NEXT_PUBLIC_SITE_URL`. On Vercel the production URL is used as a fallback.

## Accessibility and performance

- Semantic landmarks, a skip link and visible focus styles.
- Keyboard-operable tabs, accordion, menus and filters.
- Form error summary with linked fields.
- `prefers-reduced-motion` turns off reveal and decorative motion.
- Content is visible without JavaScript.
- Pages are statically prerendered. Diagrams are SVG and HTML, not images. Fonts are self-hosted through `next/font`.

## Security headers

Set in `next.config.ts`:

- `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`
- `Permissions-Policy`, HSTS
- `poweredByHeader` is disabled.

---

## Deploying to Vercel

1. Push the repository to GitHub, GitLab or Bitbucket.
2. In Vercel, choose **Add New → Project**, import the repository and keep the detected Next.js settings.
3. Under **Settings → Environment Variables**, add the variables from `.env.example`:
   - At minimum `NEXT_PUBLIC_SITE_URL` for Production.
   - The email variables before taking enquiries.
   - Optionally `NEXT_PUBLIC_SHOW_DRAFTS=true` for the **Preview** environment only.
4. Deploy, then add your domain under **Settings → Domains** and pick one canonical host (`www` or apex). Match `NEXT_PUBLIC_SITE_URL` to it and redeploy.
5. After launch:
   - Submit `https://<domain>/sitemap.xml` in Google Search Console.
   - Send a real test enquiry.
   - Run Lighthouse on the home, a service page and a case study.

---

## Before launch: founder checklist

- [ ] Business email, phone/WhatsApp, social links and response window are set, or intentionally left blank.
- [ ] Production domain set in `NEXT_PUBLIC_SITE_URL`.
- [ ] Resend configured and a test enquiry received.
- [ ] Each project's year, role, relationship and permission confirmed. Switch `permissionStatus` to `approved`.
- [ ] Outcome sources (for example, the Kudra metrics) documented.
- [ ] Approved screenshots added where available.
- [ ] Privacy Policy and Terms reviewed, with an adviser where appropriate.
- [x] Brand logo (eaSKy Technology Studio) in place — see [Brand](#brand).
- [ ] Optional: an approved reversed (light) logo for dark backgrounds, if one is wanted.
# easky
