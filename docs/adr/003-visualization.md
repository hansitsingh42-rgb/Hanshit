# ADR 003: Shared visualization model with SVG and Canvas renderers

## Status

Accepted

## Context

FORGE needs to display algorithm steps and data structures. Some views need individually interactive and accessible elements; others may contain enough visual items that updating many DOM nodes becomes expensive.

Tying algorithm code to one rendering technology would make it harder to test computation and change presentation.

## Decision

Define a renderer-neutral visualization model. Use SVG for interactive structures and diagrams. Use Canvas for dense, high-volume drawing. Both renderers consume the same normalized events or snapshots.

The computation engine does not import React, manipulate the DOM, or depend on a renderer.

## Alternatives

- SVG only: strong accessibility and interaction support for individual elements, but can become expensive with very large numbers of nodes.
- Canvas only: suitable for dense drawing, but individual objects need additional work for hit testing, labels, and accessible interaction.
- React DOM elements only: straightforward for small views, but not the preferred approach for dense animated visualizations.

## Trade-offs

Two renderers add implementation and testing work. A shared model limits duplication, but it must be designed around actual visualization needs rather than becoming a generic graphics framework.

Canvas content needs accessible alternatives such as controls, descriptions, and a textual representation of the current state.

## Consequences

- Keep renderer code separate from algorithm logic.
- Bound event history and prefer snapshots when appropriate.
- Use SVG where individual elements need interaction.
- Use Canvas only where profiling or expected density justifies it.
- Test the same model against renderer-independent correctness expectations.
