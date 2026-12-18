/**
 * Restaurant Admin data namespace inside the shared JenCeo Realtime Database.
 * Do not change the JenCeo-DataBase prefix: existing applications share this RTDB.
 */
export const DATABASE_ROOT = "JenCeo-DataBase/Restaurant-Admin/Admin";
export const databasePath = (...segments) =>
  [DATABASE_ROOT, ...segments]
    .filter(Boolean)
    .map((part) => String(part).replace(/^\/+|\/+$/g, ""))
    .join("/");
