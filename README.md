# Allegiance India — Website

Next.js 14 (App Router) website for Allegiance India LLP — a multi-vertical Indian enterprise with three operating divisions: Foods & Exports, Infrastructure, and Healthcare.

## Tech stack

- **Framework:** Next.js 14 (App Router)
- **Language:** JavaScript / React 18
- **Styling:** Plain CSS with CSS variables (no Tailwind, no CSS-in-JS — easy to hand off)
- **Fonts:** Fraunces (serif) + Inter (sans), loaded from Google Fonts
- **Output:** Fully static — every page is pre-rendered at build time
- **Dependencies:** Only React and Next.js

## Pages

| Route | File |
|---|---|
| `/` | Group homepage |
| `/about` | About the group |
| `/foods` | Foods & Exports division |
| `/infrastructure` | Infrastructure division |
| `/healthcare` | Healthcare division |
| `/contact` | Contact / enquiry routing |

---

## Deploy to Vercel — 3 ways

### Option A — Drag-and-drop (no Git needed, 60 seconds)

1. Go to **[vercel.com/new](https://vercel.com/new)** and sign in (free account works).
2. Click **"Deploy"** → at the bottom, find the option to **upload a folder / drop a zip**.
3. Drag the `allegiance-web.zip` file (or the unzipped folder) onto the upload area.
4. Vercel auto-detects Next.js. Click **Deploy**.
5. After about a minute, you get a live URL like `allegiance-web-xyz.vercel.app`.

### Option B — Via GitHub (recommended for ongoing work)

1. Create a new repo on GitHub (private is fine).
2. Push this folder to it:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/<your-username>/allegiance-web.git
   git push -u origin main
   ```
3. On Vercel → **"Add New Project"** → import the GitHub repo → Deploy.
4. Every future `git push` redeploys automatically. Preview URLs for every branch.

### Option C — Vercel CLI (for developers)

```bash
npm install -g vercel
cd allegiance-web
vercel
```

Follow prompts. First deploy creates the project, subsequent runs update it.

---

## Connect your custom domain

After deploying:

1. Vercel project → **Settings** → **Domains**.
2. Add `allegianceindia.com` (and `www.allegianceindia.com`).
3. Vercel shows you the DNS records to set at your domain registrar (typically an A record + CNAME).
4. SSL certificate is provisioned automatically — usually within minutes.

---

## Develop locally

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

```bash
npm run build      # Production build
npm start          # Serve production build
```

---

## File structure

```
allegiance-web/
├── app/
│   ├── layout.js              # Root layout, metadata
│   ├── globals.css            # All styling — single file, no preprocessor
│   ├── page.js                # Group homepage
│   ├── about/page.js
│   ├── foods/page.js
│   ├── infrastructure/page.js
│   ├── healthcare/page.js
│   └── contact/page.js
├── components/
│   ├── Nav.js                 # Top navigation
│   └── Footer.js              # Footer (variant-aware)
├── package.json
├── next.config.js
├── jsconfig.json              # Path alias @/
└── README.md
```

## Design system (in `app/globals.css`)

CSS variables drive the entire design:

```css
--navy:     #0B2C5C   /* Master brand */
--red:      #C8102E   /* Accent / italic emphasis */
--foods:    #1A7A3E   /* Foods division */
--infra:    #2C5F7C   /* Infrastructure division */
--health:   #0A8B8B   /* Healthcare division */
```

Change a single variable to recolour an entire division.

## What's left to do before public launch

This is a working visual scaffolding. To go live publicly, plan to add:

- Real photography (founder, facilities, products) — currently using design placeholders
- Working contact form (the page lays it out; backend wiring needed — Formspree, Vercel Forms, etc.)
- Product detail pages for the Foods division (full SKU pages — content questionnaire already sent separately)
- Project case studies for Infrastructure
- NICaS clinical evidence section for Healthcare (with regulatory review)
- Sustainability / ESG content
- Blog / Insights content
- Verify all certification claims and copy with each division head
- Have the Healthcare section reviewed by a regulatory advisor (CDSCO compliance for medical device marketing in India)

---

© 2026 Allegiance India LLP.
