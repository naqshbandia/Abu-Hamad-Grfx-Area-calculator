# Security Specification — Abu-Hamad Grfx Area Calculator

## 1. Data Invariants
1. **Owner-Only PII Isolation (`/licenses/{licenseId}`)**: Customer names, phone numbers, device IDs, and unlock codes are PII and licensing secrets. Only the verified owner (`request.auth.token.email == 'mirakhel2023@gmail.com'` with `request.auth.token.email_verified == true`) may `get`, `list`, `create`, `update`, or `delete` `/licenses/{licenseId}`.
2. **Owner-Only Settings (`/app_settings/{settingId}`)**: Only the verified owner may read or write registration settings (`/app_settings/{settingId}`).
3. **Immutable Ownership & Timestamps**: `ownerUid` and `createdAt` must equal `request.auth.uid` and `request.time` on creation, and cannot be altered on update. `updatedAt` must always equal `request.time`.
4. **Strict Field Allowlisting & Boundary Enforcement**: Every document must match exact required/allowed keys (`hasAll` + `hasOnly`), exact field types, regex patterns, and maximum string lengths (`<= 100`, `<= 300`, etc.).
5. **Default-Deny Catch-All**: Any unmatched document path is explicitly denied (`allow read, write: if false;`).

## 2. The "Dirty Dozen" Attack Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated Read on Licenses**: Anonymous/signed-out client calls `getDocs(collection(db, 'licenses'))`.
2. **Unauthenticated Create on Licenses**: Signed-out client writes `{ customerName: "Attacker", ... }` to `/licenses/hack1`.
3. **Non-Admin Signed-In User Read**: Random Google account (`attacker@gmail.com`) attempts `getDoc(doc(db, 'licenses', 'lic_1'))`.
4. **Unverified Admin Email Spoof**: Account with `email: 'mirakhel2023@gmail.com'` and `email_verified: false` attempts read/write.
5. **Shadow Field Injection on Create**: Admin attempts to create `/licenses/lic_2` with extra ghost field `isSuperAdmin: true`.
6. **Owner UID Spoofing**: Admin attempts to create `/licenses/lic_3` with `ownerUid: 'other-uid'`.
7. **Client-Forged Timestamp**: Create payload passes `createdAt: new Date(0)` instead of `request.time` (`serverTimestamp()`).
8. **Immutable Field Mutation on Update**: Update modifies `createdAt` or `ownerUid`.
9. **Resource Poisoning via Oversized ID**: Path `/licenses/${'a'.repeat(200)}` exceeds `isValidId()` 128-char limit.
10. **Regex Injection in Phone/DeviceID**: `phone: "<script>alert(1)</script>"` fails `^[0-9+\-\s]+$`.
11. **Invalid Enum Value**: `status: "lifetime_free"` fails `in ['active', 'blocked']`.
12. **Oversized String Poisoning**: `notes: 'x'.repeat(500)` exceeds `maxLength: 300`.
