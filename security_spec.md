# Security Specification — Час Пик 2ПЛ

## 1. Data Invariants
- Every document in `/reviews/{reviewId}` must have `authorName` (2..50 chars), `haircut` (2..60 chars), `rating` (int 1..5), `comment` (3..400 chars), and server-verified `createdAt == request.time`, with no extra shadow fields.
- Every document in `/blacklistProposals/{proposalId}` must have `candidateName` (2..60 chars), `reason` (3..300 chars), `proposedBy` (2..50 chars), `status == 'pending'` on creation, and server-verified `createdAt == request.time`.
- All document IDs (`reviewId`, `proposalId`) must match `^[a-zA-Z0-9_\-]+$` and be `<= 128` characters.
- Visitors cannot modify or delete existing reviews or proposals; only verified admin (`psihologiabelforta@gmail.com` with `email_verified == true`) can update proposal status or delete records.

## 2. Dirty Dozen Payloads (Must Fail with PERMISSION_DENIED)
1. Review with ghost field `{ ..., isVerified: true }`
2. Review with oversized comment (`> 400` chars)
3. Review with invalid rating `6` or `0` or `"5"`
4. Review with client-spoofed `createdAt` not equal to `request.time`
5. Review with invalid document ID containing `/` or `> 128` chars
6. Unauthenticated update to an existing review
7. Unauthenticated delete of an existing review
8. Blacklist proposal created with `status: "approved"` instead of `"pending"`
9. Blacklist proposal with ghost field `{ ..., adminNote: "hack" }`
10. Blacklist proposal with oversized `reason` (`> 300` chars)
11. Unauthenticated update of proposal `status`
12. Admin impersonation with `email_verified: false`
