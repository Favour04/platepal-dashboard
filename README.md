# PlatePal — Zero Hunger Community Dashboard

PlatePal is the dashboard for the PlatePal Zero Hunger community — a Next.js application that helps coordinate food donations, display volunteer activities, and visualize community impact.

## What this Project Does
- Provides an admin and volunteer dashboard to log donations, shifts, and distribution events.
- Visualizes key metrics (meals delivered, active volunteers, donation trends).
- Integrates with mapping and scheduling APIs to coordinate pickups and drop-offs.
- Designed for accessibility and easy deployment to Vercel for rapid community rollout.

## Tech stack
- Next.js (App Router, TypeScript)
- React + Server Components
- Tailwind CSS (or your preferred styling)
- Optional: Prisma / PostgreSQL for persistence, Vercel for hosting

## Quick Start

1. Install dependencies:
```bash
npm install
# or
yarn
# or
pnpm install
```

2. Run development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

3. Open http://localhost:3000

## Available Scripts
- dev — run locally in development
- build — production build
- start — run production build locally
- lint — run linters
- test — run tests (if configured)

## Environment
Create a .env.local with at least:
```
NEXT_PUBLIC_API_BASE_URL=https://api.your-platepal.org
DATABASE_URL=postgresql://user:pass@host:port/dbname
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_secret_here
```
Adjust according to enabled integrations (map provider keys, email, etc.).

## Project Structure (high level)
- app/ — Next.js App Router pages and layouts
- components/ — UI components
- lib/ — helpers, API clients
- prisma/ or migrations/ — database schema (if using Prisma)
- public/ — static assets

## Deployment
- Recommended: Vercel. Connect the repository, set environment variables, and deploy.
- Or build with `npm run build` and host on any Node-compatible platform.

## Contributing
- Open issues for bugs or feature requests.
- Fork, create a feature branch, submit a pull request with a clear description and related issue.
- Keep changes small and include tests where appropriate.

## License & Code of Conduct
- Include an appropriate open-source license (e.g., MIT) and a community Code of Conduct to ensure safe collaboration.

If you want, I can add example env files, CI config, or a simple contributing template next.
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
