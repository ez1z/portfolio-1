# Portfolio

An interactive 3D portfolio built as a futuristic city you can explore. Projects are districts, résumé sections are apps on a glass desktop, and a hidden terminal controls weather, time of day, and navigation.

Built with **Next.js 16**, **React Three Fiber**, and real OpenStreetMap data for [Türkmenabat](https://www.openstreetmap.org/).

**Live demo:** deploy to Vercel or run locally (see below).

## Features

- **Explorable city** — Walk a meter-scale 3D map generated from OSM building footprints
- **District-based navigation** — Engineering (projects), Education, Achievements, Contact, and a locked Observatory ending
- **Desktop UI** — macOS-style windows for About, Experience, Projects, Achievements, Resume, Contact, and Settings
- **Terminal** — Press `` ` `` for commands like `help`, `goto pulse`, `night`, `rain`, `stats`, and easter eggs
- **Live GitHub stats** — Optional `GITHUB_TOKEN` for richer API data; powers the `stats` command and city growth cues
- **Accessible fallback** — Simplified 2D experience when WebGL is unavailable

## Projects in the city

| Building | Project | Stack highlights |
|----------|---------|------------------|
| Hospital | [Pulse](https://github.com/ez1z/pulse) | Next.js, Prisma, Gmail API |
| University Campus | [UniPath](https://github.com/ez1z/unipath) | Next.js, Supabase, Gemini |
| Command Center | [Aegis](https://github.com/ez1z/aegis) | Flutter, offline-first |
| Tech Office | [PartnerUp](https://github.com/ez1z/partnerup) | Realtime party game |

Each building opens an interactive project window with live demos where available.

## Getting started

**Requirements:** Node.js 20+, npm

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

Create `.env.local` (optional):

```bash
# Raises GitHub API rate limits for /api/github and the `stats` terminal command
GITHUB_TOKEN=ghp_...
```

Works without a token; unauthenticated limits apply.

### Regenerating the city mesh

Building geometry is baked from `export.geojson` into `src/lib/city.generated.json`:

```bash
npm run build:city
```

Re-run whenever the OSM export changes.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |
| `npm run build:city` | Bake OSM GeoJSON → city mesh JSON |

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) + [Drei](https://github.com/pmndrs/drei) + postprocessing
- [Zustand](https://github.com/pmndrs/zustand) for client state
- [Framer Motion](https://www.framer.com/motion/) for UI motion
- [Tailwind CSS 4](https://tailwindcss.com/)

## Deploy

Deploy on [Vercel](https://vercel.com/new). Set `GITHUB_TOKEN` in project settings if you want full GitHub API access in production.

## License

Private — all rights reserved.
