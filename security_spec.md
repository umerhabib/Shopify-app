# Security Specification - ShopiTrack Pro

## Data Invariants
1. **Orders**: An order must belong to an email address. Only the user with that email or an admin can read it.
2. **Analytics**: Analytic events are write-only for users (via proxy ideally, but if client-side, restricted). Only admins can read analytics.
3. **Users**: A user can only read and write their own profile.

## The Dirty Dozen Payloads (Rejection Targets)
1. **Identity Spoofing**: Attempt to create an order with someone else's email.
2. **Privilege Escalation**: Attempt to set `role: 'admin'` in a user profile.
3. **ID Poisoning**: Use a 2KB string as an order ID.
4. **Data Injection**: Add `isVerified: true` to an order document.
5. **PII Leak**: Attempt to list all orders in the collection.
6. **State Skip**: Attempt to update an order's status to 'fulfilled' without permission.
7. **Orphaned Record**: Create an analytic event without a timestamp.
8. **Resource Exhaustion**: Send a 500KB string in a `params` field of an analytic event.
9. **Timestamp Spoofing**: Provide a `createdAt` in the past for a new user profile.
10. **Cross-User Read**: User A attempts to read User B's profile.
11. **Admin Path Access**: Regular user attempts to write to the `admins` collection (if it exists) or read `analytics`.
12. **Immutability Breach**: Attempt to change the `email` field of an existing order.

## Test Runner (firestore.rules.test.ts placeholder)
We will verify these failures using the emulator and rules logic.
