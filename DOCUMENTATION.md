# Portfolio Documentation

This document describes the **Next.js portfolio application** in this repository and how to maintain, validate and deploy it. The standalone `design-reference.html` is a visual/interaction reference; it is not the production entry point.

## 1. Application overview

- **Framework:** Next.js App Router, React 19 and TypeScript.
- **Styling:** Tailwind CSS 4 plus the shared rules in `app/globals.css`.
- **3D:** Three.js through React Three Fiber and Drei.
- **Motion:** GSAP and ScrollTrigger for the pinned cinematic hero.
- **Languages:** English and Arabic, with RTL layout for Arabic.
- **Production domain:** https://ahmedmohyeldinabdrabbo.online
- **Primary entry point:** `app/page.tsx` → `components/site.tsx` → `components/portfolio/redesign-site.tsx`.

The live application is component-based. Do not copy the standalone HTML file over the Next.js app or treat it as the deployed homepage.

## 2. Homepage sections

The homepage is composed in `components/portfolio/redesign-site.tsx`:

1. **Cinematic hero** — `components/portfolio/cinematic-laptop.tsx` and `components/portfolio/laptop-canvas.tsx`. A 3D laptop opens as the visitor scrolls, screen text types in the selected language, circuit signals and a processor are revealed, and five digital disciplines are introduced. The 3D canvas pauses when the hero is outside the viewport. Mobile and reduced-motion users receive a simplified static scene.
2. **About** — positioning statement and working principles.
3. **Services** — five selectable service categories: Web Development & Digital Experiences, Digital Marketing & Media Buying, Social Media Management, Photography & Creative Production, and AI & Business Automation. Service copy is maintained in `locales/portfolio-copy.ts`. The inquiry form reflects the currently selected service.
4. **Connected growth journey** — the website-to-conversion ecosystem, also maintained in `locales/portfolio-copy.ts`.
5. **Selected work** — searchable, filterable project cards with live-site links and internal case-study links.
6. **AI and data** — examples of support, sales, document, analytics, automation and lead-generation systems.
7. **Marketing and growth** — service explanations for social media, media buying, creative production and performance optimisation.
8. **Creative production** — currently an art-direction / digital-storytelling visual treatment. Replace the illustrative blocks with approved photography assets before presenting this as a finished photography portfolio.
9. **Process** — Discover, Design, Build and Grow.
10. **Why work together** — collaboration principles.
11. **FAQ** — common project and engagement questions.
12. **Contact** — project inquiry form and WhatsApp contact.
13. **Footer and assistant** — site links and the floating Ask Ahmed AI assistant.

## 3. Where to edit content

| Content | Source |
| --- | --- |
| Homepage composition, navigation and section layout | `components/portfolio/redesign-site.tsx` |
| English and Arabic homepage copy | `locales/portfolio-copy.ts` |
| Cinematic hero copy and five world labels | `locales/portfolio-copy.ts` |
| Project records, descriptions, categories, technologies and case-study content | `data/projects.ts` |
| Arabic project-content translations | `locales/project-content.ts` |
| Site name, domain, email, WhatsApp and social profiles | `lib/site.ts` |
| Global styles, responsive rules, RTL and reduced-motion rules | `app/globals.css` |
| SEO metadata and structured data | `app/layout.tsx` |
| Sitemap | `app/sitemap.ts` |
| Robots policy | `app/robots.ts` |
| Contact form | `components/contact-form.tsx` |
| AI assistant UI | `components/portfolio-chatbot.tsx` |
| AI assistant API and FAQ fallback | `app/api/chat/route.ts` |
| 3D laptop scene | `components/portfolio/laptop-canvas.tsx` |
| Hero scroll pinning and scene progress | `components/portfolio/cinematic-laptop.tsx` |

### Adding a project

Add a record to the `projects` array in `data/projects.ts`. Each project includes:

- A unique `slug` used by the case-study route `/work/[slug]`.
- `name`, `category`, `tag`, `description` and `technologies`.
- `url` / `liveUrl` for the published project.
- `role`, `services`, `challenge`, `approach` and `outcome` for the case study.
- `image`, `previewImage` and `imageAlt` for project imagery.

The current `liveShot()` helper uses the external thum.io screenshot service to render live-site previews. This avoids hand-maintained gradient placeholders, but it introduces a third-party image dependency. For long-term reliability and consistent visual quality, replace these remote previews with approved, locally stored screenshots when available. Check that you have permission to publish each screenshot.

### Editing services

The five homepage service tabs and their details live in `locales/portfolio-copy.ts`, under `categories` and `serviceDetails`, with separate English and Arabic copy. Keep the order of the five categories and five detail entries aligned. The selected category is passed to the contact form.

## 4. Language, RTL and accessibility

- The language preference is stored as `ahmed-language` in local storage and a cookie.
- `useLocale()` reads the current locale; the language switch updates the document language and direction and dispatches `portfolio-language-change`.
- Arabic layout uses logical spacing utilities and RTL-aware styles.
- Metadata includes canonical and language alternates.
- Keep meaningful image alt text, labelled form controls, visible keyboard focus, semantic headings and accessible names for icon-only controls.
- The cinematic hero respects `prefers-reduced-motion`; on small screens it uses a static scene to reduce GPU load.
- Test both languages after changing shared components. Do not assume that a correct English layout guarantees correct Arabic wrapping.

## 5. AI assistant

The assistant UI posts to `/api/chat`.

- Without `OPENAI_API_KEY`, the endpoint uses a built-in FAQ response mode.
- With `OPENAI_API_KEY`, it calls the OpenAI Responses API.
- `OPENAI_MODEL` optionally selects the model; the route currently has a code-defined default.
- The route limits message length, keeps at most eight history messages, applies a per-process rate limit and uses a request timeout.
- If the provider request fails, the endpoint falls back to the FAQ response.

Set server-side environment variables in Vercel. Never expose an API key through a `NEXT_PUBLIC_` variable or commit secrets to Git.

## 6. Contact workflow

The contact form validates name and email, then opens the visitor's email application with a prefilled message addressed to the email configured in `lib/site.ts`. It does **not** send an email automatically. The separate WhatsApp link remains available as an alternative.

Update `site.email` and `site.whatsapp` in `lib/site.ts` if the contact destinations change. Verify both links after editing them.

## 7. SEO and discovery

SEO is implemented through Next.js metadata and route files:

- `app/layout.tsx` defines the title, description, keywords, canonical URL, English/Arabic alternate URLs, Open Graph, Twitter card, icons, robots directives and Person / WebSite / ProfessionalService structured data.
- `app/opengraph-image.tsx` creates the social sharing image.
- `app/sitemap.ts` includes static pages, project case studies and insight routes.
- `app/robots.ts` exposes the sitemap and allows normal crawling.

When adding or removing a public route, update the sitemap and confirm the canonical and alternate URLs remain correct. Verify the rendered metadata in the deployed HTML, not only in source code.

## 8. Local development and validation

Requirements: Node.js 24.x (see `package.json`).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Run the project checks before publishing:

```bash
npm run typecheck
npm run build
```

Or run both through:

```bash
npm run check
```

The `pretypecheck` and `prebuild` scripts run `scripts/dedupe-localization-keys.mjs` before the respective command. GitHub Actions runs typechecking and a production build for pushes to `main` and pull requests targeting `main`.

## 9. Deployment and release safety

- Work on the `new-design` branch and use its Vercel preview deployment for review.
- Keep `main` as the production branch. Do not merge or retarget the pull request until the preview, build and review checks are satisfactory.
- Check the Vercel build output and the deployed site at desktop and mobile widths.
- Verify the hero with WebGL enabled and with reduced motion enabled.
- Check English and Arabic, keyboard navigation, form validation, assistant fallback/live modes, project filters, case-study links, metadata, sitemap and robots output.
- After approval, merge through the existing pull request workflow; confirm the production deployment only after the merge is intentionally approved.

## 10. Known limitations and follow-up QA

These are not represented as completed work:

- **Photography portfolio:** the creative section is still illustrative. Approved real photography assets and captions are required.
- **Project screenshots:** current previews are requested from thum.io at runtime. A local screenshot set would remove that external dependency.
- **AI availability:** live responses require a valid server-side OpenAI API key and a supported model configuration; otherwise the FAQ fallback is used.
- **Visual QA:** run Lighthouse and real-device/browser checks for desktop, tablet and mobile, including Arabic RTL, before treating performance and accessibility scores as verified.
- **3D QA:** test WebGL failure, low-power mobile devices, browser zoom and reduced-motion behavior.
- **Content verification:** confirm each project description and case-study outcome is accurate and approved for public use.

A successful typecheck or production build does not replace browser testing or Lighthouse measurement.
