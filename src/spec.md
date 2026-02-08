# Specification

## Summary
**Goal:** Make the Valentine’s app copy include a configurable proposer name (default: “IRFAN”) alongside the existing partner-name personalization.

**Planned changes:**
- Add a clearly labeled proposer-name configuration constant (default “IRFAN”) near the existing partner-name configuration in `frontend/src/App.tsx`.
- Update user-facing copy to include the proposer name without changing the app’s overall flow, including (1) the success overlay celebration message and (2) at least one always-visible on-page line (e.g., signature in the main card or footer).
- Update message-generation utilities and their call sites to accept/propagate proposer name so success messages can be personalized with both partner name and proposer name.

**User-visible outcome:** The app shows personalized messages that include both the partner’s name and the proposer’s name (“IRFAN”), and changing the proposer-name constant updates all places where it appears.
