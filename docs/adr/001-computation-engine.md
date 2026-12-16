# ADR 001: TypeScript reference engine with an optional WebAssembly backend

## Status

Accepted

## Context

FORGE needs an algorithm implementation that is easy to inspect and test, while also providing a meaningful way to study a lower-level implementation. Using C++ and WebAssembly for every operation would add build and debugging work without a demonstrated benefit.

## Decision

Use TypeScript as the reference engine. Add a C++ implementation compiled to WebAssembly for one selected workload in v1, provided it can share the same input and output contract and pass the same correctness fixtures.

The engine boundary will be independent of React, browser rendering, authentication, and persistence.

## Alternatives

- TypeScript only: simplest to build and maintain, but does not demonstrate a second execution backend.
- C++/WebAssembly only: introduces toolchain and interoperability costs and makes the reference behavior less approachable.
- Server-side native execution: adds infrastructure and execution-isolation requirements that do not fit the browser-first v1 scope.

## Trade-offs

The hybrid approach demonstrates language interoperability and enables a fair comparison, but requires a compiler toolchain, a stable interface, artifact handling, and tests across both implementations.

WebAssembly is not guaranteed to be faster than optimized JavaScript for every workload. The extra backend is justified only when its implementation and measurements add useful evidence.

## Consequences

- TypeScript defines the reference behavior and test fixtures.
- WebAssembly must pass the same correctness tests.
- The application must support a TypeScript fallback.
- Benchmarks must document input, warm-up, repetitions, runtime, and device conditions.
- The initial WASM scope is one workload, not a general native-code execution service.
