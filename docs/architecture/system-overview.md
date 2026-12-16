# FORGE system overview

## Purpose

FORGE is a browser-based computer science laboratory. The first release is intentionally narrow: a sorting experiment that can run through a TypeScript reference engine or a selected C++/WebAssembly backend, then present its result through a common visualization layer.

This document describes the intended architecture. Components marked as planned are not present in M0.

## System boundaries

### Browser application

The Next.js application owns navigation, controls, accessible interaction, and presentation. It collects experiment settings and passes validated inputs to the experiment controller.

### Experiment controller

The controller coordinates one run:

1. Validate the selected algorithm and input.
2. Select an available computation engine.
3. Execute the work in a Web Worker when it could block the main thread.
4. Normalize the output and metrics.
5. check the result against expected invariants or test fixtures where applicable.
6. Send normalized events or snapshots to the visualization layer.
7. Offer the user an option to save the experiment record.

The controller should not contain algorithm implementations or renderer-specific drawing code.

### Computation engines

The TypeScript engine is the reference implementation. It favors clarity and testability and defines expected behavior for the supported algorithm.

The WebAssembly engine is an optional implementation for a selected workload. It must follow the same input and output contract and pass the same correctness fixtures. It should be retained only if it provides a useful engineering or measured performance benefit.

The application must handle browsers where the WebAssembly module cannot be loaded and fall back to the TypeScript implementation.

### Worker boundary

A Web Worker keeps CPU work off the main UI thread. The worker receives bounded, structured input and returns structured results or progress events. It must support cancellation or termination and report failures without leaving the interface in a loading state.

A worker is not a security sandbox for arbitrary code. FORGE will run only application-owned algorithms, not code supplied by users.

### Visualization

The computation layer emits a renderer-neutral representation: operation events, state snapshots, or both. SVG is intended for individually interactive structures and diagrams. Canvas is intended for dense, high-volume drawing.

Both renderers consume the same model. Neither renderer decides algorithm correctness or owns the computation state.

Animation history must be bounded. The application should not retain an unlimited event list for large inputs.

### Server and persistence

The server handles authentication-aware persistence operations. It validates incoming records and derives the current user from a verified session; it must not trust a user ID supplied by the browser as proof of ownership.

Supabase Auth provides identity and PostgreSQL stores saved experiment metadata and results. Row Level Security policies protect user-owned records. The browser executes v1 experiments locally; the server does not act as a general-purpose compute service.

## Data flow

```text
User
  |
  v
Next.js workspace
  |
  v
Experiment controller
  |                         |
  v                         v
TypeScript engine       Web Worker
                            |
                            v
                       WASM engine
  |                         |
  +------------+------------+
               |
               v
       Normalized result/events
               |
         +-----+------+
         |            |
         v            v
     SVG renderer  Canvas renderer
               |
               v
       Optional save request
               |
               v
     Next.js server boundary
               |
               v
     Supabase Auth + PostgreSQL
```

The diagram shows logical responsibilities, not a claim that all components have been implemented.

## Reliability and correctness

- Keep algorithm logic independent from React and the DOM.
- Test algorithm outputs against known fixtures and edge cases.
- Run equivalent fixtures against TypeScript and WebAssembly.
- Validate messages crossing worker and API boundaries.
- Bound input size, event history, and execution time.
- Handle worker errors, unsupported features, and cancellation.
- Keep measurement metadata with the result so comparisons can be interpreted.

## Performance measurement

Timing in a browser is affected by the device, browser, runtime warm-up, background activity, and input distribution. Results must record the engine and algorithm version, input characteristics, run conditions, and measurement method.

Do not compare one cold WebAssembly run with a warmed-up TypeScript run and call the result a general speedup. Use repeated trials and report the spread as well as a central estimate. Do not publish performance claims until the measurement procedure is implemented and repeatable.

## Security boundaries

- No arbitrary code execution.
- Validate and bound all experiment input.
- Use a worker for responsiveness, not as a claim of complete isolation.
- Keep server credentials out of client bundles.
- Verify the user session on the server.
- Enforce row ownership in application logic and PostgreSQL Row Level Security.
- Do not store unnecessary personal data in experiment records.

## Current implementation status

M0 provides the Next.js scaffold, TypeScript configuration, Tailwind setup, and baseline documentation. The engines, worker protocol, renderers, database schema, authentication, and persistence remain future milestones.
