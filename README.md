# FORGE

FORGE is an interactive computer science laboratory. It is being built to make algorithms and selected systems concepts easier to inspect through controlled experiments.

The first release focuses on one sorting laboratory. It will compare a readable TypeScript implementation with a C++ implementation compiled to WebAssembly, show the work through a shared visualization model, and let users save experiment records.

## Project status

**Current milestone: M0 — foundation.**

The repository currently contains the Next.js application scaffold and project configuration. The algorithm engines, WebAssembly module, experiment runner, visualization controls, authentication, and persistence are planned work. They are not implemented yet.

## Planned v1 scope

- Sorting algorithms with correctness tests.
- A TypeScript reference engine and one measured WebAssembly implementation.
- Browser execution, using a Web Worker for computation that could block the interface.
- SVG and Canvas renderers that consume the same visualization data.
- Experiment inputs and results that can be saved by an authenticated user.
- A documented method for comparing results without treating one machine's timings as universal.

The first release will not execute user-submitted native code or arbitrary scripts.

## Technology

- Next.js App Router and React
- TypeScript
- Tailwind CSS
- C++ compiled to WebAssembly for a selected workload
- Supabase Auth and PostgreSQL for saved experiments, when persistence is implemented
- Vitest and Playwright for automated tests, when test suites are introduced
- GitHub Actions for continuous integration

Dependencies and exact versions are recorded in `package.json` and, after local dependency resolution, `package-lock.json`.

## Requirements

- Node.js 24
- npm

Use the Node version recorded in `.nvmrc`.

## Local setup

Clone the repository and switch to the working branch:

```bash
git clone -b forge/m0-foundation https://github.com/hansitsingh42-rgb/Hanshit.git
cd Hanshit
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project checks

Run these checks before opening or updating a pull request:

```bash
npm run lint
npm run typecheck
npm run build
```

The CI workflow uses `npm ci`, which requires a committed `package-lock.json`. Generate it with `npm install` and commit it before expecting a clean CI run.

## Repository layout

- `src/app/` — Next.js routes, root layout, and global styles.
- `docs/architecture/` — system boundaries and high-level design.
- `docs/adr/` — accepted architecture decisions.
- `.github/workflows/` — automated repository checks.

Feature directories will be added when their implementation begins. The repository should not contain empty layers just to anticipate possible future work.

## Architecture notes

The browser runs experiments. TypeScript provides the reference implementation. A selected workload may use a WebAssembly backend after correctness and performance have been measured. Rendering is separate from computation: SVG and Canvas consume a common visualization representation.

The server is responsible for identity, authorization, and persistence. It does not run the v1 algorithms. User-owned records must be protected by server-side authorization and PostgreSQL Row Level Security.

See [the system overview](docs/architecture/system-overview.md) and the accepted decisions in [docs/adr](docs/adr/).

## Security

- Do not commit credentials, tokens, private keys, or local environment files.
- Keep Supabase service-role credentials server-only if a later milestone requires them.
- Validate and bound experiment inputs before execution.
- Do not use `eval` or provide arbitrary user-code execution.
- Treat browser workers as a way to keep the interface responsive, not as a complete security boundary.
- Enforce ownership on the server and in database policies.

M0 does not require environment variables or external service credentials. The `.env.example` file is a placeholder for future configuration names only.

## Known limitations

- No sorting implementation or experiment execution exists yet.
- No C++ source or WebAssembly build pipeline exists yet.
- No SVG or Canvas visualization renderer exists yet.
- Supabase authentication and persistence are not configured.
- No benchmark results are published. Performance claims will wait for a documented and repeatable measurement process.
- The CI workflow requires the lockfile to be committed before its `npm ci` step can succeed.

## Development approach

Work is split into small milestones. Each milestone should include the tests and documentation needed for the behavior it adds. Architecture decisions are recorded as ADRs; changes to an accepted decision should update or supersede the relevant record.

## License

No license has been selected yet. Until one is added, the repository should be treated as having no granted open-source reuse license.
