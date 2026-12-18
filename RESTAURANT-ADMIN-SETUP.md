# Restaurant Admin – setup and first Super Admin

## Important credential note
The requested temporary password `123456` is weak. Create the Firebase Authentication account only in the intended Firebase project, use a strong temporary password, sign in once, and change it immediately. Never commit a real password or Firebase service-account key to this project. This frontend cannot securely create a privileged Firebase Auth account from an unauthenticated state; create the initial Auth identity in Firebase Console or with a trusted Admin SDK environment.

## First Super Admin
1. Select the **new Restaurant Firebase project** in Firebase Console (not the Guruji-Admin project).
2. Enable Authentication → Sign-in method → Email/Password.
3. Authentication → Users → Add user: `prakash@gmail.com` and a strong temporary password.
4. Enable Realtime Database and copy its database URL into `.env`.
5. Copy `.env.example` to `.env` and populate all values. Set `VITE_BOOTSTRAP_SUPER_ADMIN_EMAIL=prakash@gmail.com`.
6. Ensure the initial development database rules permit the signed-in bootstrap account to read/write `Restaurant-Admin/Admin/**`. Production rules must be designed and deployed before real customer/payment data is entered. The bootstrap routine uses a one-time transaction at `Restaurant-Admin/Admin/Bootstrap/superAdminUid` and writes the profile at `Restaurant-Admin/Admin/Users/{FirebaseAuthUID}`.
7. Run `npm install` then `npm run dev`; sign in with the Firebase Auth account. The login flow creates the Super Admin profile once, then opens the dashboard.
8. Change the temporary password immediately. Remove the bootstrap email setting after the first Super Admin is established and remove/lock the bootstrap write path in production rules.

## Database namespace
This project now uses the Realtime Database root `Restaurant-Admin/Admin`, separate from Guruji-Admin and the previous JenCeo path. Do not point this build at the Guruji database. The app expects `Users`, `Roles`, `Indexes`, `Sequences`, and `Bootstrap` beneath this root.

## Current implementation status
- Existing shared React/Firebase shell and authentication flow retained.
- Restaurant navigation, role visibility and route registration added.
- Dark navy/blue dashboard theme aligned to the supplied AdminKit reference.
- New module routes open a clearly labelled workspace scaffold. They are not yet CRUD-connected; implement and test each workflow before using it for live operations.
- Dashboard figures are illustrative placeholders, not live reporting.

## Suggested delivery phases
1. Auth, admin users, branch model and permission rules.
2. Menu catalogue, categories, modifiers, pricing and availability.
3. Orders, online orders, kitchen display, dispatch and delivery lifecycle.
4. Customers, quotations, invoicing, payments and refunds.
5. Inventory, recipes, suppliers, purchasing, stock movements and wastage.
6. Expenses, investments, cash/bank, GST and financial reports.
7. Employees, shifts, attendance, leave and payroll.
8. Multi-branch analytics, marketing, website integration, audit and production security.
