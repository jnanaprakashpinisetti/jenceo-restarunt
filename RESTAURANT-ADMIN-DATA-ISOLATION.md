# Restaurant Admin – isolated data namespace update

## What changed in `src/`

1. Realtime Database paths are now grouped beneath:
   `JenCeo-DataBase/Restaurant-Admin/`
2. Admin identity/profile and RBAC data remain grouped under `Admin/`.
3. Login events are stored under `Authentication/LoginLogs`.
4. Audit events are stored under `ActivityLogs/AuditLogs`.
5. Business records and donation records are stored under `BusinessData/`.
6. Every Firebase Storage file path is automatically prefixed with `Restaurant-Admin/`.
7. First Super Admin bootstrap no longer scans the whole Users collection. It claims the bootstrap UID transactionally and creates the profile for the UID of the account that actually signed in.
8. AuthProvider now rejects a profile whose stored email does not match the authenticated Firebase account email. This prevents an incorrectly paired UID/profile from receiving the wrong role.

## Resulting Realtime Database structure

```text
JenCeo-DataBase/
├── AdminRequests/                 # existing JenCeo data - unchanged
├── ArchivedUsers/                 # existing JenCeo data - unchanged
├── Users/                         # existing JenCeo data - unchanged
├── authentication/                # existing JenCeo data - unchanged
├── app/                           # existing JenCeo data - unchanged
└── Restaurant-Admin/
    ├── Admin/
    │   ├── Bootstrap/
    │   │   └── superAdminUid
    │   ├── Users/
    │   │   └── {firebaseAuthUid}
    │   ├── Roles/
    │   ├── Indexes/
    │   │   └── usernames/
    │   └── Sequences/
    ├── Authentication/
    │   └── LoginLogs/
    ├── ActivityLogs/
    │   └── AuditLogs/
    └── BusinessData/
        ├── Records/
        ├── Donations/
        └── DonationsPrivate/
```

The code uses one central path resolver in `src/config/databasePaths.js`. Existing services continue calling `databasePath("Users")`, `databasePath("AuditLogs")`, etc.; the resolver routes each group to its dedicated namespace.

## Firebase Storage structure

All calls through `src/firebase/firebaseStorage.js` now write/read/delete below:

```text
gs://jenceo-admin.firebasestorage.app/
└── Restaurant-Admin/
    ├── employee-photos/
    ├── user-avatars/
    ├── product-images/
    ├── order-attachments/
    ├── invoices/
    └── documents/
```

Pass relative paths to `uploadFile`, `getFileURL`, and `deleteFile`; the helper adds `Restaurant-Admin/` automatically. If a caller already passes a path beginning with `Restaurant-Admin/`, it will not be duplicated.

The supplied `storage.restaurant-admin.rules` contains a Storage rules block for authenticated access to this folder. Merge this block into the existing Storage rules in Firebase Console. Do not replace existing Storage rules blindly: your screenshot shows other JenCeo folders, and their exact current access rules were not supplied.

## Important Firebase Authentication limitation

Firebase Authentication users do not live inside Realtime Database or Storage folders. They belong to the Firebase **project-wide Authentication user pool**. A path such as `Restaurant-Admin/Authentication/Users` cannot physically contain or isolate Firebase Auth accounts.

With the current `JenCeo-Admin` Firebase project:
- Firebase Auth accounts remain shared with JenCeo and other apps in that project.
- Restaurant Admin's user profiles, role assignments, username indexes and login logs are isolated in the RTDB namespace above.
- Restaurant Admin's files are isolated under the Storage `Restaurant-Admin/` folder.
- Firebase Auth's password reset, password update and sign-in operations still use the shared project-wide Auth service.

If you require completely separate Auth users, sign-in providers, password policies, quotas and Storage bucket, create a separate Firebase project for Restaurant Admin and put its own web-app config in `.env`. That is the only way to fully isolate Firebase Authentication.

## Critical UID/email check from your screenshots

Your Authentication screenshot appears to show:
- `prakash143@gmail.com` associated with a UID beginning `pvTdVInF...`
- `prakash@gmail.com` associated with a different UID beginning `th45...`

The screenshots truncate the second UID, so verify the full value in Firebase Authentication. Do **not** assign `prakash@gmail.com` to the `pvTdVInF...` UID unless Firebase confirms that exact UID belongs to that email.

The new login provider checks that `profile.email` matches the signed-in Firebase user's email. A mismatch is rejected instead of granting the role stored on the wrong UID. The bootstrap flow creates the Super Admin profile using `auth.currentUser.uid`, so it does not need a manually guessed UID.

If a manually created profile exists under the wrong UID, inspect it and remove/correct it only after confirming the actual owner. Do not delete an Authentication user to fix a database profile mismatch.

## Database rules and existing JenCeo compatibility

`database.rules.json` was updated with the new Restaurant Admin namespaces while retaining the supplied JenCeo rules for compatibility.

Important: the supplied rules contain a broad authenticated read/write grant at `JenCeo-DataBase`. Because Firebase Realtime Database rules cascade, that parent grant also allows signed-in users to read/write descendants, including Restaurant Admin. Child rules cannot override that grant. This update separates the data paths; it does not yet provide a security boundary between apps.

To enforce strict per-app isolation, the broad parent grant must eventually be removed and replaced with complete scoped rules for **all** existing JenCeo nodes as well as Restaurant Admin. The uploaded JenCeo rules file does not include every node visible in your database screenshot, so do not deploy a restrictive replacement until the full current rules and all JenCeo read/write paths have been audited. The current supplied rules file is retained to avoid unexpectedly breaking existing JenCeo modules.

## Apply the update

1. Back up the current Realtime Database JSON and Firebase Storage rules.
2. Replace your project's `src/` with the contents of `src-updated.zip`.
3. Compare the supplied `database.rules.json` with the live rules before deploying.
4. Merge `storage.restaurant-admin.rules` into the current Storage rules; do not overwrite legacy folder permissions.
5. Keep the existing Firebase project and `.env` values if you are continuing to share the JenCeo-Admin project.
6. Restart Vite after changing environment variables.

No existing JenCeo database nodes are moved or deleted by this code update. New Restaurant Admin writes use the new namespace.
