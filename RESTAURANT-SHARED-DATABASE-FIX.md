# Restaurant Admin – Shared JenCeo Realtime Database configuration

## Correct database location

This project uses the existing Firebase project `JenCeo-Admin` and the existing Realtime Database URL shown in your Firebase screenshot:

`https://jenceo-admin-default-rtdb.firebaseio.com/`

The existing database has a top-level node named `JenCeo-DataBase`. Restaurant Admin is namespaced below it:

`JenCeo-DataBase/Restaurant-Admin/Admin/`

The source setting is in `src/config/databasePaths.js`. Do not change it back to `Restaurant-Admin/Admin`, because that path is at the database root and is outside the root node in your supplied rules.

## Configure the web app

1. Open Firebase Console > Project settings > Your apps > Restaurant-Admin.
2. Copy the web app configuration values from that app.
3. Create `.env` in the project root by copying `.env.example`.
4. Fill in the API key, Auth domain, Storage bucket, Messaging Sender ID and App ID from the Restaurant-Admin web app configuration. The project ID and RTDB URL should match the JenCeo-Admin Firebase project and its Realtime Database.
5. Confirm Authentication > Sign-in method > Email/Password is enabled.
6. Confirm `prakash@gmail.com` exists in Firebase Authentication. The password is the password set on that Firebase Authentication user; it is not created by the React source.
7. Restart Vite after changing `.env`: stop the dev server, then run `npm run dev`.

## Deploy the supplied RTDB rules

`database.rules.json` is a valid JSON version of the rules you pasted (comments removed so Firebase can parse it). `firebase.json` already points to this file.

Before deploying, select the correct Firebase project. Because you have multiple Firebase projects/accounts, inspect `.firebaserc` and run:

`firebase projects:list`

Then deploy only the RTDB rules to the intended project:

`firebase deploy --only database --project jenceo-admin`

Do not deploy if the Firebase CLI project ID shown by `firebase projects:list` is not the project that owns `jenceo-admin-default-rtdb`.

## First login flow

The designated bootstrap account signs in through Firebase Authentication. The app then creates its first restaurant-admin profile under:

`JenCeo-DataBase/Restaurant-Admin/Admin/Users/{FirebaseAuthUID}`

and claims:

`JenCeo-DataBase/Restaurant-Admin/Admin/Bootstrap/superAdminUid`

The account must exist in Firebase Authentication before this can work. If the bootstrap slot was already claimed, inspect its UID before changing or deleting it.

## Security warning about the rules you supplied

Your pasted rules grant `.read: true` and `.write: true` to every authenticated user at the entire `JenCeo-DataBase` node. Realtime Database rules cascade: deeper rules cannot revoke a permission already granted by a parent. Therefore these rules allow any signed-in user to read/write the existing JenCeo data as well as the Restaurant Admin namespace. I preserved the supplied behaviour for compatibility, but this is not safe for production or for multiple applications with different access levels.

The next security step should be to remove the broad `.read` and `.write` grants from `JenCeo-DataBase` and define scoped rules for each existing app and for `Restaurant-Admin`. Do this only after auditing the other applications, because tightening the shared parent rules can affect their existing functionality.

## Do not change these existing structures

This update does not move or rename existing JenCeo nodes such as `Users`, `authentication`, `UserIndex`, or `app`. Restaurant Admin data is stored in its own child namespace.
