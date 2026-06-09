# Begüm Demir — Actress Portfolio Website

A modern, elegant Turkish-language actress portfolio built with Next.js 14 App Router, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v3
- **Theming**: next-themes (light/dark, system preference)
- **Animations**: framer-motion
- **Icons**: lucide-react
- **Database**: Prisma + PostgreSQL (schema defined, static data used in Phase 1)
- **Fonts**: Playfair Display (serif, headings) + Inter (sans, body) via `next/font/google`

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout, font setup, ThemeProvider
│   ├── page.tsx            # Home (one-page scroll sections)
│   ├── portfolio/          # /portfolio gallery page
│   ├── etkinlikler/        # /etkinlikler events page
│   └── api/                # Future API routes (see api/README.md)
├── components/
│   ├── providers/          # ThemeProvider wrapper
│   ├── ui/                 # Reusable UI primitives (AnimatedSection)
│   ├── sections/           # Home page sections (Hero, About, etc.)
│   ├── portfolio/          # Portfolio grid, lightbox, filter tabs
│   └── events/             # Event card & list components
├── lib/
│   ├── content.ts          # All typed site content (swap to DB/CMS later)
│   ├── strings.ts          # All Turkish UI labels (centralized for i18n)
│   └── prisma.ts           # Prisma client singleton
├── prisma/
│   └── schema.prisma       # DB schema (Phase 1 models + future stubs)
└── public/                 # Static assets (add real images here)
```

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env` and set your PostgreSQL connection string:

```
DATABASE_URL="postgresql://user:password@localhost:5432/begum_portfolio?schema=public"
```

> **Note**: For Phase 1, the database is not required for the site to run. Content is served from `lib/content.ts`. The Prisma setup is ready for Phase 2.

### 3. Generate Prisma client (optional for Phase 1)

```bash
npm run db:generate
```

If you want to create the tables:

```bash
npm run db:push
```

### 4. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customization

### Content
Edit `lib/content.ts` to update:
- Actress name, tagline, social links, agent info
- Hero image (or switch to video by changing `heroMedia.type`)
- Portfolio items
- Events
- Press items

### UI Text
All Turkish strings are centralized in `lib/strings.ts`. Edit labels, placeholders, and messages there.

### Colors & Fonts
All design tokens are in `tailwind.config.ts`. The palette:
- `cream-*`: Light mode backgrounds
- `charcoal-*`: Dark mode backgrounds / text  
- `gold-*`: Accent color

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home (hero, showreel, about, selected works, events preview, newsletter, contact) |
| `/portfolio` | Full portfolio gallery with filter tabs and lightbox |
| `/etkinlikler` | Events page with Upcoming / Past tabs |

## Phase Roadmap

| Phase | Features |
|-------|----------|
| **Phase 1** ✅ | Public site (current) |
| **Phase 2** | Analytics (`/api/track`), Newsletter backend (`/api/subscribe`) |
| **Phase 3** | Admin panel, auth, CMS |

See `app/api/README.md` and commented sections in `prisma/schema.prisma` for future stubs.

## Adding Real Images

Replace the `picsum.photos` and `unsplash.com` URLs in `lib/content.ts` with real image paths, e.g. `/images/portfolio-1.jpg`. Place images in the `public/` directory.
