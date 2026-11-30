---
name: learning-progress
description: Implement or extend the unified learning progress tracking SDK/events for COT Learning (started/progressed/completed, resume position, course aggregates). Use when building the player, progress APIs, or completion rules.
---

# Learning Progress Tracking

## Goal
One event model for multiformat lessons (video first) so progress is durable and resumable.

## Event model
Minimum event types:
- `started` — first open of a lesson
- `progressed` — heartbeat with `positionSeconds` and/or `percent`
- `completed` — lesson finished (provider ended, or percent threshold)

Suggested payload fields: `userId`, `lessonId`, `courseId`, `type`, `positionSeconds`, `percent`, `clientTs`, `idempotencyKey`.

## Implementation checklist
1. Prisma models for raw events + aggregated `LessonProgress` / `CourseProgress`
2. Server Action or `POST /api/progress` with Zod validation + auth
3. Idempotent writes (`idempotencyKey` unique per user)
4. Throttle `progressed` (e.g. every 10–15s or 5% jumps)
5. Player adapter interface:
   ```ts
   type MediaAdapter = {
     onProgress: (p: { positionSeconds: number; percent: number }) => void
     onEnded: () => void
   }
   ```
6. Resume: load last `positionSeconds` when opening a lesson
7. Course completion rule (e.g. all required lessons `completed`) → trigger diploma skill later

## Tests
- Reject anonymous writes
- Idempotent duplicate events
- Aggregate updates to percent/completedAt
- Resume returns last position

## Out of scope
- Paid entitlement checks beyond the stub
- Live attendance tracking (later)
