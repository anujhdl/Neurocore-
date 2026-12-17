# NeuroCore Firestore Security Specification

## 1. Data Invariants
1. Every document in `/users/{userId}` and its subcollections (`/attempts`, `/dailySessions`, `/reviewItems`, `/coachReports`) belongs strictly to the authenticated user whose `request.auth.uid == userId` and `request.auth.token.email_verified == true`.
2. Subcollection documents cannot be created unless the parent `/users/{userId}` profile document exists (Master Gate).
3. `uid`, `userId`, and `createdAt` are immutable after document creation.
4. Timestamps (`createdAt`, `updatedAt`) must match `request.time` (server timestamps only).
5. `TrainingAttempt` and `CoachReport` records are append-only historical logs and cannot be modified after creation.
6. Every string field is bounded by strict `.size()` limits matching `firebase-blueprint.json`, and every list field is bounded by a maximum element count.
7. Path variables (`userId`, `attemptId`, `dateKey`, `itemId`, `reportId`) must match `^[a-zA-Z0-9_\-]+$` and be at most 128 characters.

## 2. The Dirty Dozen Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Cross-user profile read**: User B attempts `get(/users/userA)` -> DENIED.
2. **Cross-user attempt write**: User B attempts `create(/users/userA/attempts/a1)` with `userId: "userA"` -> DENIED.
3. **UID spoofing in body**: User A attempts `create(/users/userA/attempts/a2)` with `userId: "userB"` -> DENIED.
4. **Shadow/ghost field injection**: User A attempts `create(/users/userA)` with extra field `isAdmin: true` -> DENIED.
5. **Unverified email write**: Unverified auth token (`email_verified: false`) attempts `create(/users/userA)` -> DENIED.
6. **Client-forged timestamp**: User A attempts `create(/users/userA/dailySessions/2026-12-16)` with arbitrary past `createdAt` instead of `request.time` -> DENIED.
7. **Immutable field tampering on update**: User A attempts `update(/users/userA)` changing `uid` or `createdAt` -> DENIED.
8. **Attempt history rewriting**: User A attempts `update(/users/userA/attempts/a1)` to inflate score -> DENIED.
9. **Oversized string / Denial of Wallet**: User A attempts `create(/users/userA/dailySessions/2026-12-16)` with a 50KB `journalRecalledEvents` string -> DENIED.
10. **Unbounded array injection**: User A attempts `create(/users/userA/attempts/a3)` with 100 entries in `wrongItemIds` -> DENIED.
11. **Path ID poisoning**: User A attempts `create(/users/userA/attempts/bad$id/extra)` or 200-char ID -> DENIED.
12. **Blanket collection list scraping**: User B attempts `list(/users/userA/attempts)` or `list(/users)` -> DENIED.
