# PROMPT FOR ANTIGRAVITY: Build the InfraEnc website

Work in Planning mode. **Before writing any code**, give me (1) an implementation plan, (2) a design-token file (colors, type scale, spacing) and (3) a sitemap. Wait for my approval, then build.

---

## 1. Who we are

**InfraEnc** is a small, new cloud infrastructure audit agency. We review a client's AWS / Azure / Google Cloud setup (read-only access) and deliver a written report with prioritised fixes.

- **Audit areas:** Cost, Backups & recovery, Monitoring & alerts, Reliability.
- **Clients:** SaaS and software startups of roughly 5 to 100 people, with little or no dedicated DevOps. Markets: India first, then UK / US.
- **Deliverables:** Executive Summary, Detailed Findings, Risk Matrix, Cost Savings Map, Prioritised Remediation Roadmap, one review meeting.
- **Typical timeline:** 5 to 10 working days after access is given.
- **Not included (say this clearly on the site):** security testing / penetration testing, compliance certification (SOC 2, ISO 27001), application code review, carrying out the fixes.
- **How we work:** the founders run sales and quality review. Technical work is done by vetted independent cloud specialists under NDA. Be transparent about this; never claim a large in-house team.
- **Data handling:** read-only access only, no changes made to the client environment, access removed within 2 days of delivery, client data deleted within 30 days, NDA and written scope agreement before any work.
- **Satisfaction policy:** one free revision of the report; if still unsatisfied, 50% refund. Do NOT write "money-back guarantee" or "zero risk".
- **Founding client program:** our first 3 to 5 clients get a discounted audit in exchange for a testimonial and (anonymous or named) case study.

## 2. Hard honesty rules (very important)

We are new. The site must not look bigger than we are.

- NO fake testimonials, client logos, case studies, review stars, "trusted by" bars, user counts, awards, certifications or invented statistics.
- NO claims of cybersecurity services. We do infrastructure audits only.
- Any section that needs real proof later (testimonials, logos, case studies, team photos) must exist as a component controlled by a flag in `content/site.config.ts` (e.g. `showTestimonials: false`) and stay hidden for now.
- The sample report must be clearly labelled **"Illustrative sample, fictional data"**.
- Prices come from config. Default: show "Fixed price, quoted within 24 hours" with no numbers, until I fill them in.
- Legal pages are drafts and must carry a small internal note: "Have a lawyer review before launch."

## 3. Design direction: must NOT look AI-generated

**Feel:** a quiet, serious engineering consultancy. Editorial and technical, like a well-made report, not a SaaS landing-page template.

**Avoid completely:**
- Purple/blue gradients, gradient text, glassmorphism, glowing blobs, particle or mesh backgrounds
- Emoji as icons, stock photos of people at laptops, 3D blobs, generic illustrations
- The pattern of "hero + row of 3 identical icon cards + row of 3 more identical cards"
- Big rounded corners everywhere, heavy drop shadows, pill buttons on everything
- Dark-mode neon "cyber" look (we are not a security firm yet)
- Marketing clichés in copy: "unlock", "empower", "seamless", "cutting-edge", "leverage", "supercharge", "elevate", "revolutionize", "in today's digital landscape", "next-generation"

**Use instead:**
- **Palette:** warm paper background (~`#F7F5F0`), near-black ink text (~`#14171F`), muted grey for secondary text, hairline borders (~`#E3DFD6`), ONE accent colour (a deep teal or green such as `#0E7C66`), plus amber/red used only for severity labels in report visuals. One dark section is allowed (near-black `#101418`).
- **Type:** a serif for headings (Newsreader or Source Serif 4), a clean grotesque for body (Geist or Inter Tight), a monospace (JetBrains Mono) for technical labels, IDs and numbers. Load via `next/font`. Tight, confident type scale; real hierarchy.
- **Layout:** 12-column grid, generous whitespace, hairline rules instead of shadows, small radii (4 to 6px). Vary section layouts: split layouts, numbered lists, tables, long-form text, so no two sections look the same.
- **Visuals that prove expertise:** (a) an HTML-rendered excerpt of our sample audit report (findings table with severity tags, a savings map table); (b) simple, precise line diagrams in inline SVG (audit process; read-only access flow). No stock imagery.
- **Motion:** subtle only (150 to 250 ms fade/translate on scroll-in, hover underline). Respect `prefers-reduced-motion`. No parallax.
- **Copy:** plain, specific, concrete, short sentences. Write like an experienced engineer talking to a founder. Use specifics ("idle EC2 instances, unattached volumes, unused Elastic IPs") instead of adjectives.

## 4. Tech stack (dynamic website)

- Next.js (App Router) + TypeScript + Tailwind CSS
- PostgreSQL via Prisma (SQLite locally, Neon or Supabase in production)
- Forms: React Hook Form + Zod validation, server actions or API routes
- Email: Nodemailer via SMTP (we use Zoho Mail; credentials from env vars), plus an auto-reply to the sender
- Spam protection: Cloudflare Turnstile + honeypot field + basic rate limiting
- Blog: MDX files in `/content/insights` with frontmatter, reading time, RSS feed
- Booking: embed for Cal.com or Calendly (URL from env)
- Analytics: Plausible or Umami (script from env, off by default)
- OG images: `next/og` dynamic generation
- Never hard-code secrets. Provide `.env.example`.

## 5. Pages and content

1. **Home**: one-sentence value statement + primary CTA "Request an audit" and secondary "See a sample report". Sections: the 4 audit areas (with what we actually check), how an audit works (numbered steps), sample-report preview, "what we don't do" (honest scope), how we handle your access and data, founding client program, FAQ, closing CTA.
2. **Services**: overview of the 4 audit areas, each with a plain list of checks:
   - Cost: idle or oversized servers, unused storage volumes, unused IPs, savings plans / reserved capacity
   - Backups: automated backups, retention, whether restores have ever been tested
   - Monitoring: alerts, dashboards, logging, who gets notified
   - Reliability: single points of failure, database replicas, multi-zone setup
3. **Service detail pages (4):** `/services/cost`, `/services/backups`, `/services/monitoring`, `/services/reliability`. Each: problem in plain words, what we check, what you receive, typical findings (generic, no invented stats).
4. **Packages**: Starter / Growth / Advanced, with scope differences driven by config. Prices hidden by default (flag). Include the "Not included" list.
5. **How it works**: kickoff and scope, read-only access, automated + manual review, gap and cost analysis, report, review meeting. Include timeline and what we need from you (read-only role instructions).
6. **Sample report**: rendered illustrative report with fictional data and a clear label. Optional email-gated PDF download.
7. **Security and data handling**: read-only access, NDA, deletion timelines, use of vetted specialists (transparent), what happens at the end.
8. **About**: our story, the two founders (name, role, short real bio, photo from config; hide section if empty), our approach, "we are new and here's how we reduce your risk" (written scope, read-only access, revision-first policy). No fake credentials.
9. **Insights (blog)**: index with tags + post template. Seed with 2 genuinely useful, accurate starter posts, e.g. "A 15-minute check for unused cloud resources" and "Have you ever tested your backup restore?". No made-up statistics.
10. **Request an audit**: multi-step form (company, website, cloud provider(s), monthly cloud bill range, team size, areas of interest, access contact, preferred call time, consent checkbox). Saves to DB, emails us, auto-replies, then shows a thank-you page.
11. **Contact / Book a call**: short form + calendar embed + email address.
12. **FAQ** (can be a section reused on Home and Packages).
13. **Legal:** Privacy Policy (consider India DPDP Act and GDPR basics), Terms, Cookie notice (only if analytics enabled).
14. **System pages:** custom 404, thank-you, `/admin`.
15. **/admin (lightweight):** password or credentials login via env, table of submitted leads (date, company, status, notes), status dropdown (New / Contacted / Call booked / Proposal sent / Won / Lost), CSV export.

## 6. Global requirements

- Fully responsive; design mobile-first and check at 375, 768 and 1280 px. Sticky, minimal header with a clear "Request an audit" button; simple footer with nav, email and legal links.
- Content lives in `content/site.config.ts` and MDX, not scattered through components: brand name, tagline, email, social links, package details, price visibility flag, team, feature flags.
- Accessibility: WCAG AA contrast, visible focus states, semantic HTML, labelled form fields, keyboard-friendly.
- Performance: Lighthouse 95+ on mobile for Performance, Accessibility, SEO, Best Practices. No heavy libraries. Self-host fonts through `next/font`.
- SEO: unique title and meta per page, `sitemap.xml`, `robots.txt`, canonical URLs, JSON-LD (Organization, Service, FAQ).
- Brand: text wordmark "InfraEnc" in the serif heading font for now (no generated logo). Include a simple favicon from the first letters.
- Domain and email addresses come from config and env (placeholders for now).

## 7. How to work

1. Plan, tokens and sitemap first. Wait for my approval.
2. Build the design system and shared components (header, footer, buttons, section layouts, report-excerpt component, form components).
3. Build pages in this order: Home, Request an audit (end to end, including DB and email), Services and detail pages, Packages, How it works, Sample report, Security, About, Insights, Contact, Legal, 404, Admin.
4. Use the browser agent to screenshot each page at 375, 768 and 1280 px; fix spacing, overflow and contrast problems.
5. Run lint, type-check and build with no errors. Test the audit-request form end to end with Turnstile in test mode.
6. Write a `README.md` with local setup, env vars, database migration, how to edit content and flags, and how to deploy (Vercel + Neon/Supabase).
7. Finish with a short checklist of everything I must replace before launch (placeholders, legal review, real founder bios, prices, domain, SMTP, calendar link).

## 8. Final self-check before you say you are done

- If someone showed this site to an experienced designer, would they guess it came from a template or an AI tool? If yes, simplify and make it more specific.
- Is there any statement on the site that we cannot prove today? Remove or hide it behind a flag.
- Do all pages share one consistent system, with no stray styles and no placeholder "Lorem ipsum"?
