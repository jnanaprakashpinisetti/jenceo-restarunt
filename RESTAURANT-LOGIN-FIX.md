# Restaurant Admin – Login and Firebase bootstrap fix

## What was fixed
- The designated first Super Admin no longer triggers a legacy collection-wide profile lookup before bootstrap.
- AuthProvider waits for the login page's one-time bootstrap flow when the configured bootstrap email has no profile yet.
- Both React Router v7 future flags are enabled; these warnings were non-fatal.
- Added `database.rules.json` and connected it in `firebase.json`.

## Before signing in
1. In Firebase Console > Authentication > Sign-in method, enable Email/Password.
2. Create `prakash@gmail.com` in Authentication. Set a temporary password in the Firebase Console; change it immediately after first login.
3. In the same Firebase project, open Realtime Database and copy its exact database URL into `VITE_FIREBASE_DATABASE_URL`.
4. Verify all other `VITE_FIREBASE_*` values belong to this same Firebase project.
5. In `.env` set:
   `VITE_BOOTSTRAP_SUPER_ADMIN_EMAIL=prakash@gmail.com`
6. Stop and restart Vite after changing `.env` (`npm run dev`).

## Deploy Realtime Database rules
From the project root, run:
`firebase deploy --only database`

Make sure Firebase CLI is logged into the account that owns the target project and select the correct project with:
`firebase use --add`

The included rules are a **temporary bootstrap/development baseline**, not final production rules. They permit the designated email to claim the first Super Admin slot once. They do not replace a full per-module RBAC rules audit. Do not deploy broad permissive rules such as `.read: true` or `.write: true`.

## First login
- Sign in using the Firebase Authentication email `prakash@gmail.com` and its temporary password.
- Login.jsx calls the bootstrap function. It claims `Restaurant-Admin/Admin/Bootstrap/superAdminUid`, creates the UID-keyed profile, then refreshes AuthProvider.
- If the bootstrap claim was already made by a different UID, do not delete it blindly. Inspect `Restaurant-Admin/Admin/Bootstrap/superAdminUid` in Realtime Database and verify the account owner first.

## Important
The password is not created by this source code. Firebase Authentication must contain the account first. Never hardcode a password in React or commit credentials to `.env`.
