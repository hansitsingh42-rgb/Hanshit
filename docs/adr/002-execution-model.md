# ADR 002: Browser-first experiment execution

## Status

Accepted

## Context

The first FORGE release is an interactive learning tool. Running its algorithms in the browser avoids sending every experiment to a server and keeps the execution path available without a compute service.

Some inputs may take long enough to make the interface unresponsive if computation runs on the main thread.

## Decision

Run v1 experiments in the browser. Use Web Workers for computation that could block the interface. The worker accepts bounded structured messages and returns results or progress data.

The backend is responsible for authenticated persistence and access control, not algorithm execution.

## Alternatives

- Main-thread execution: fewer moving parts, but larger workloads can block interaction and animation.
- Server execution: centralizes runtime and resource controls, but adds network latency, compute infrastructure, and a stronger isolation requirement.
- Browser-first without workers: keeps execution local but does not protect interface responsiveness.

## Trade-offs

Browser execution reduces backend complexity and supports local interaction. It also means performance depends on the user's device and browser, and the application must manage cancellation, memory use, and unsupported features.

A Web Worker improves responsiveness but is not a complete security sandbox. FORGE will execute only trusted application-owned algorithms.

## Consequences

- Bound input sizes and execution time.
- Define a structured worker message protocol.
- Handle cancellation, worker crashes, and unsupported WebAssembly.
- Keep persistence APIs separate from computation.
- Do not accept or execute arbitrary user-provided code.
