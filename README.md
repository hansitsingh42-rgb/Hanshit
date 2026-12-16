# FORGE

FORGE is an interactive computer science laboratory for exploring algorithms and running controlled, reproducible experiments.

## Current status

**M0 — Project foundation.** The current scope is limited to the application scaffold, TypeScript, Tailwind CSS, and baseline project configuration. Algorithm execution, WebAssembly, experiment persistence, and authentication are not implemented yet.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- React

## Requirements

- Node.js 24
- npm

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Security

M0 does not require environment variables or external service credentials. Do not commit real secrets. Future server-only credentials must never be exposed through client-side environment variables.

## Known limitations

- No algorithm engine or experiment runner yet.
- No Supabase integration or authentication yet.
- No automated CI workflow yet.
- Dependency versions are declared in `package.json`; generate and commit `package-lock.json` after resolving dependencies with npm before enabling `npm ci` in CI.
