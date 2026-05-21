# Security Specification - Agaahi AI

## Data Invariants
1. A user document (`/users/{userId}`) can only be created by the user themselves.
2. A user's `isAdmin` field cannot be modified by the user.
3. A verification record (`/users/{userId}/history/{verificationId}`) must belong to the logged-in user.
4. Timestamps must be validated using `request.time`.

## The Dirty Dozen Payloads

1. **Identity Spoofing**: Attempt to create a user document with a different ID than the authenticated user.
2. **Privilege Escalation**: Attempt to update `isAdmin` to `true` on own user document.
3. **Ghost Writes**: Attempt to save a verification record with a massive string in the `input` field.
4. **Relational Break**: Attempt to create a verification record in another user's history collection.
5. **Timestamp Fraud**: Attempt to create a verification record with a backdated or future timestamp.
6. **Shadow Fields**: Attempt to add an `isVerified: true` field to a user profile that isn't in the schema.
7. **Unauthorized Read**: Attempt to read another user's verification history.
8. **PII Leak**: Attempt to list all users to scrape emails.
9. **Query Scraping**: Attempt to query all verifications without a `userId` filter.
10. **ID Poisoning**: Attempt to use a 1MB string as a `verificationId`.
11. **Draft Bypassing**: Attempt to delete a verification record.
12. **Immutable Field Change**: Attempt to change the `createdAt` field on a user document.

## Test Runner (Logic Check)
All these payloads should return `PERMISSION_DENIED`.
