# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary (confirmed by the owner, December 2026): owners and administrators of private schools, logistics and dispatch operators, traders and small-to-medium businesses, mostly in Kano and across Northern Nigeria. They want to know whether OrchidByte can build or run software that fixes a concrete operational problem (school fees and results, deliveries and cash-on-delivery, payments, paperwork), and they need to judge credibility quickly before starting a conversation.

Inferred from the current site and not separately confirmed: most visitors arrive on phones, often from WhatsApp or referrals.

## Product Purpose

The company website of OrchidByte Solutions & General Services, a registered software company in Kano, Nigeria. It exists to turn visiting schools and small businesses into conversations and proposals for custom software, web and mobile apps, security and QA work, and to show the company's own live products as proof. Success is qualified enquiries arriving by WhatsApp, email or the contact form.

## Positioning

OrchidByte builds and runs its own live products for Northern Nigerian conditions, and anyone can open them:

- **SchoolSync**: school management for Nigerian private schools (students, attendance, fees, results, exams, timetable, parent portal).
- **Fimrash Logistics**: same-day motorcycle courier across Kano, booked by landmark, with a handover code only the recipient holds and a cash-on-delivery ledger.
- **DonSet**: airtime, data, TV, electricity and exam PINs from one wallet funded by bank transfer; failed purchases are refunded.
- **DocEase**: private PDF tools that run in the browser, so files are never uploaded.

The claim a neighbouring agency cannot copy: working software, shipped and running in Kano, rather than promises.

## Operating Context

- WhatsApp is the main contact channel: +234 815 666 1246 (wa.me/2348156661246). Email: info@orchidbyte.com.ng (changed from info@orchidbyte-solutions.com.ng in December 2026).
- The live site is https://www.orchidbyte.com.ng, deployed on Vercel from this repository. The older domain orchidbyte-solutions.com.ng serves a default server page.
- Vercel cannot run PHP, so `contact.php` does not work in production: a POST to it returns 405 (checked December 2026). Since the December 2026 redesign no page posts to it; the file stays in the repository unused.
- Vercel Web Analytics and Speed Insights scripts are loaded from `/_vercel/`.

## Capabilities and Constraints

- Pages: home (`index.html`), projects (`projects.html`), privacy policy, terms of service.
- Services currently offered: web applications, mobile apps, cybersecurity assessments and NDPR compliance work, QA and software testing, systems maintenance and support, digital transformation.
- Plain static HTML, CSS and vanilla JavaScript with no build step; keep it that way unless the owner decides otherwise.
- Existing behaviour to keep: light/dark theme toggle, mobile navigation, project filtering, FAQ, a floating WhatsApp button.
- Theme: light by default; dark when the visitor's system asks for it or the visitor picks it. A choice is saved as `ob_theme_v2` in localStorage. The old `ob_theme` key is ignored and removed, because the previous site wrote "dark" for every visitor on first load, so its values were never real choices.
- SchoolSync's public demo login is shown on the site: demo.admin@school.com / demo.admin@school.com.
- The SchoolSync demo school held almost no data when checked in December 2026: fees at ₦0.00, no fee structures, attendance not marked, one timetable period, an empty library and one test announcement. Its student and staff lists carry personal names, some possibly real, so they must not appear on the site. Until the owner fills the demo school with realistic data, the site shows SchoolSync's public sign-in screen, never its dashboard, and the share card (assets/brand/og-card.png) shows Fimrash.
- Project facts (from each project's own repository or live site):
  - SchoolSync: React 18, Vite, Tailwind CSS; Laravel 13 API on PHP 8.3; MySQL 8; Paystack fees; Termii SMS built but switched off; installable app with an offline shell. Live at https://schoolsync.orchidbyte.com.ng (the old schoolsync.orchidbyte-solutions.com.ng address redirects there).
  - Fimrash Logistics: React 19, Vite, Tailwind; plain PHP 8.1 API; MySQL. Live at https://fimrash-logistics.vercel.app.
  - DonSet: built on the AwoofPay codebase (React 18 + TypeScript, Vite, Tailwind; PHP 8.1 API with JWT; MySQL). Live at https://donset.com.ng.
  - DocEase: React 19 + TypeScript, Vite, pdf-lib, PDF.js, fflate; static, no backend. Live at https://docease-zeta.vercel.app.
- Form delivery (owner decision, December 2026): project requests are emailed through Web3Forms (`https://api.web3forms.com/submit`). The access key goes in the hidden `access_key` input of the form in `index.html`; until it is filled in, the form opens WhatsApp with the request written out and offers an email link instead.

## Brand Commitments

- Name: OrchidByte Solutions & General Services; short form "OrchidByte". Tagline: "Technology · Innovation · Solutions".
- CAC business name registration BN 9343571, shown as proof of registration.
- Logo: a CPU-chip emblem plus the "OrchidByte" wordmark. Owner decision (December 2026): keep the chip idea and the name; the mark may be redrawn cleaner for a new look. The December 2026 redesign redrew it as a simpler chip with three leads per side and an orange centre node (files in `assets/brand/`).
- Based in Kano, Nigeria.

## Evidence on Hand

Real and usable:

- The four live products and their URLs above.
- Reliability figures confirmed by the owner: 99.8% uptime SLA, 100% milestone delivery rate, zero critical breaches.
- CAC registration BN 9343571.
- Legal pages: privacy policy (NDPR) and terms of service, including a 30-day bug-fix guarantee.

Confirmed not real by the owner (December 2026), and must not appear anywhere on the site:

- The three named client testimonials (Kabiru Bello of NorthLink Logistics, Hajiya Maryam S. Danbatta of Crescent Model Academy, Chinedu Okonkwo of Apex Multi-Trade).
- Company figures: 24+ deployments, 18+ client organisations, 8+ engineers and QA staff, 3+ years active.
- SchoolSync usage figures: 12 schools live, 3,200+ active students, 65% admin hours saved, ₦14.2M fees reconciled.

Do not replace them with invented testimonials, client logos, headcounts, user counts, awards or certifications.

## Product Principles

1. **Proof over claims.** Everything stated can be opened, checked, or was confirmed by the owner; the live apps carry the credibility.
2. **Speak to Kano's schools and businesses.** Talk in plain language about their real problems (fees, results, deliveries, cash, payments, paperwork), not enterprise jargon.
3. **The project request comes first; WhatsApp stays one tap away.** Sending a project request is the main action (owner decision, December 2026). Starting a WhatsApp conversation is still one tap from anywhere on the site.
4. **Registered and accountable.** CAC registration, the legal pages and the guarantees are stated plainly.
