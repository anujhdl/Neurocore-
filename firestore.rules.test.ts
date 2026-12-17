/**
 * Dirty Dozen Security Test Matrix for NeuroCore Firestore Rules.
 * Verifies all 12 adversarial payloads against the security invariants in security_spec.md.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  targetPath: string;
  expectedOutcome: 'PERMISSION_DENIED';
  description: string;
}

export const DIRTY_DOZEN_TESTS: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Cross-User Profile Read',
    targetPath: 'users/userA',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'Authenticated userB attempts get(/users/userA) -> blocked by isOwner(userId).',
  },
  {
    id: 2,
    name: 'Cross-User Attempt Write',
    targetPath: 'users/userA/attempts/att1',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'Authenticated userB attempts create under userA subcollection -> blocked by isOwner(userId).',
  },
  {
    id: 3,
    name: 'UID Spoofing In Body',
    targetPath: 'users/userA/attempts/att2',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'userA sends userId: "userB" in body -> blocked by data.userId == request.auth.uid.',
  },
  {
    id: 4,
    name: 'Shadow Field Injection',
    targetPath: 'users/userA',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'userA includes extra field isAdmin: true -> blocked by keys().hasOnly(...).',
  },
  {
    id: 5,
    name: 'Unverified Email Write',
    targetPath: 'users/userA',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'Token with email_verified: false attempts create -> blocked by isSignedIn().',
  },
  {
    id: 6,
    name: 'Client-Forged Timestamp',
    targetPath: 'users/userA/dailySessions/2026-12-16',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'Client supplies custom past createdAt instead of serverTimestamp() -> blocked by createdAt == request.time.',
  },
  {
    id: 7,
    name: 'Immutable Field Tampering',
    targetPath: 'users/userA',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'Update attempts to change uid or createdAt -> blocked by affectedKeys().hasOnly(...) and equality check.',
  },
  {
    id: 8,
    name: 'Attempt History Tampering',
    targetPath: 'users/userA/attempts/att1',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'Update attempts to inflate score on historical attempt -> blocked by allow update, delete: if false.',
  },
  {
    id: 9,
    name: 'Oversized Journal Payload',
    targetPath: 'users/userA/dailySessions/2026-12-16',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'journalRecalledEvents exceeds 3000 characters -> blocked by size() <= 3000.',
  },
  {
    id: 10,
    name: 'Unbounded Array Injection',
    targetPath: 'users/userA/attempts/att3',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'wrongItemIds array contains > 30 elements -> blocked by size() <= 30.',
  },
  {
    id: 11,
    name: 'Day Completion Bypass Without Psychology',
    targetPath: 'users/userA/dailySessions/2026-12-16',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'Sets dayCompleted: true while psychologyDone: false -> blocked by (!data.dayCompleted || data.psychologyDone == true).',
  },
  {
    id: 12,
    name: 'Blanket Collection List Scrape',
    targetPath: 'users',
    expectedOutcome: 'PERMISSION_DENIED',
    description: 'userB attempts list(/users) or list(/users/userA/attempts) -> blocked by allow list: if false and resource.data.userId check.',
  },
];
