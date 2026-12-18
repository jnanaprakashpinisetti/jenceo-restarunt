/**
 * All Restaurant Admin Realtime Database data is isolated under this namespace.
 *
 * Physical layout:
 * JenCeo-DataBase/Restaurant-Admin/
 *   Admin/{Users,Roles,Indexes,Sequences,Bootstrap}
 *   Authentication/LoginLogs
 *   ActivityLogs/AuditLogs
 *   BusinessData/{Records,Donations,DonationsPrivate}
 *
 * Existing JenCeo nodes remain siblings and are not modified by this app.
 */
export const RESTAURANT_DATABASE_ROOT = "JenCeo-DataBase/Restaurant-Admin";

const PATH_GROUPS = Object.freeze({
  Users: ["Admin", "Users"],
  Roles: ["Admin", "Roles"],
  Indexes: ["Admin", "Indexes"],
  Sequences: ["Admin", "Sequences"],
  Bootstrap: ["Admin", "Bootstrap"],
  AuditLogs: ["ActivityLogs", "AuditLogs"],
  LoginLogs: ["Authentication", "LoginLogs"],
  Data: ["BusinessData", "Records"],
  Donations: ["BusinessData", "Donations"],
  DonationsPrivate: ["BusinessData", "DonationsPrivate"],
});

export const databasePath = (...segments) => {
  const clean = segments
    .filter((part) => part !== undefined && part !== null && String(part) !== "")
    .map((part) => String(part).replace(/^\/+|\/+$/g, ""))
  if (!clean.length) return RESTAURANT_DATABASE_ROOT;
  const [first, ...rest] = clean;
  const grouped = PATH_GROUPS[first] || [first];
  return [RESTAURANT_DATABASE_ROOT, ...grouped, ...rest].join("/");
};
