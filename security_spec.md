# Firestore Security Specification

## Data Invariants
1. **User Identity**: A user can only create or modify their own profile, favorites, and notifications.
2. **Role Integrity**: Only users with the 'admin' role (verified via `exists()` check) can modify Roles, Courts, Memberships, and PromoCodes.
3. **Reservation Consistency**: A reservation must have a valid `userId` (matching the requester) and a valid `courtId`.
4. **Financial Security**: Payments and Invoices are immutable once created, except for status updates by authorized payment providers or admins.
5. **Temporal Integrity**: All `createdAt` and `updatedAt` fields must use server-side timestamps.

## The "Dirty Dozen" Payloads (Denial Tests)

1. **Identity Spoofing**: Attempting to create a user profile with a UID different from the authenticated user.
2. **Role Escalation**: A regular user attempting to update their `role` to 'admin'.
3. **Price Manipulation**: Creating a reservation with a `totalPrice` of 0.
4. **Unauthorized Deletion**: A user trying to delete another user's reservation.
5. **Ghost Fields**: Adding unverified fields like `isInternalAdmin: true` to a court document.
6. **ID Poisoning**: Using a 1MB string as a `courtId` to cause resource exhaustion.
7. **Future Dating**: Setting a `createdAt` timestamp to a future date.
8. **Invalid State Skip**: Moving a reservation from 'pending' directly to 'completed' without 'confirmed' status.
9. **PII Leak**: A non-owner attempting to read a user's notification stream.
10. **Promo Hijack**: Attempting to update a `promoCode` usage count manually.
11. **Negative Rate**: Setting a `court`'s `hourlyRate` to a negative number.
12. **Orphaned Review**: Creating a review for a non-existent court.

## Test Runner (firestore.rules.test.ts)
(To be implemented once rules are drafted)
