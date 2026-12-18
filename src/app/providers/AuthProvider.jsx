import React, { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { get, ref, update } from "firebase/database";
import { auth, database } from "../../firebase/firebaseConfig";
import { databasePath } from "../../config/databasePaths";
import { ROLES, normalizeRoleId } from "../../authorization/roles";

export const AuthContext = createContext(null);

const normalizeRole = (profile) => {
  const legacyRoles = Array.isArray(profile?.roles) ? profile.roles : [];
  return normalizeRoleId(profile?.role || (legacyRoles.length === 1 ? legacyRoles[0] : null));
};

const bootstrapEmail = String(import.meta.env.VITE_BOOTSTRAP_SUPER_ADMIN_EMAIL || "").trim().toLowerCase();
const isBootstrapAccount = (firebaseUser) =>
  Boolean(bootstrapEmail && String(firebaseUser?.email || "").trim().toLowerCase() === bootstrapEmail);

async function loadProfile(firebaseUser) {
  const byUid = await get(ref(database, databasePath("Users", firebaseUser.uid)));
  if (byUid.exists()) {
    const currentProfile = byUid.val();
    if (!currentProfile.role && Array.isArray(currentProfile.roles) && currentProfile.roles.length === 1) {
      try {
        await update(ref(database, databasePath("Users", firebaseUser.uid)), {
          role: currentProfile.roles[0], roles: null, migratedAt: Date.now(), schemaVersion: 2,
        });
      } catch (migrationError) {
        console.warn("Single-role profile normalization was not permitted:", migrationError);
      }
      currentProfile.role = currentProfile.roles[0];
    }
    return { profile: currentProfile, profileKey: firebaseUser.uid };
  }

  // The designated first administrator is bootstrapped by the login flow.
  // Do not perform a collection-wide legacy query before that first profile exists.
  if (isBootstrapAccount(firebaseUser)) return { profile: null, profileKey: null };
  return { profile: null, profileKey: null };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(auth));
  const [authError, setAuthError] = useState("");

  const hydrateUser = useCallback(async (firebaseUser) => {
    if (!firebaseUser) { setUser(null); setAuthError(""); return; }
    setAuthError("");
    if (!database) throw new Error("Firebase Realtime Database is not configured. Check VITE_FIREBASE_DATABASE_URL.");

    const { profile, profileKey } = await loadProfile(firebaseUser);
    if (profile?.email && String(profile.email).trim().toLowerCase() !== String(firebaseUser.email || "").trim().toLowerCase()) {
      setAuthError("This database profile UID is linked to a different email address than the signed-in Firebase account. Ask the Super Admin to correct the UID/email mapping.");
      setUser(null);
      await signOut(auth);
      return;
    }
    if (!profile) {
      if (isBootstrapAccount(firebaseUser)) {
        // Login.jsx performs the one-time, email-restricted bootstrap write.
        setUser(null);
        setAuthError("");
        return;
      }
      setAuthError(`Firebase authenticated ${firebaseUser.email || "this account"}, but no user profile was found under ${databasePath("Users", firebaseUser.uid)}. Ask an administrator to link this account.`);
      setUser(null);
      return;
    }

    const rolesSnapshot = await get(ref(database, databasePath("Roles")));
    const role = normalizeRole(profile);
    if (!role) {
      setAuthError("Your account profile has no valid single role. Ask the Super Admin to correct your user profile.");
      setUser(null);
      await signOut(auth);
      return;
    }

    const now = Date.now();
    const status = String(profile.status || (profile.active === false ? "inactive" : "active")).toLowerCase();
    const startsAt = Number(profile.accessStartsAt || 0);
    const expiresAt = Number(profile.accessExpiresAt || 0);
    if (status !== "active" || (startsAt && now < startsAt) || (expiresAt && now >= expiresAt)) {
      setAuthError(expiresAt && now >= expiresAt
        ? "Your account access has expired. Contact your administrator."
        : startsAt && now < startsAt
          ? `Your access starts on ${new Date(startsAt).toLocaleString()}.`
          : "Your account is inactive. Contact your administrator.");
      setUser(null);
      await signOut(auth);
      return;
    }

    setUser({
      ...firebaseUser, uid: firebaseUser.uid,
      email: firebaseUser.email || profile.email || "",
      displayName: profile.displayName || profile.name || firebaseUser.displayName || "",
      username: profile.username || "", staffId: profile.staffId || "",
      role, permissionOverrides: profile.permissionOverrides || { allow: [], deny: [] },
      rolePermissions: rolesSnapshot.exists() ? rolesSnapshot.val() : {},
      status, accessStartsAt: profile.accessStartsAt || null,
      accessExpiresAt: profile.accessExpiresAt || null,
      superiorUid: profile.superiorUid || null, profile, profileKey,
    });
  }, []);

  useEffect(() => {
    if (!auth) { setLoading(false); setAuthError("Firebase Authentication is not configured."); return undefined; }
    return onAuthStateChanged(auth, async (nextUser) => {
      setLoading(true);
      try { await hydrateUser(nextUser); }
      catch (error) {
        console.error("Unable to load account profile:", error);
        setUser(null);
        const denied = error?.code === "PERMISSION_DENIED" || /permission_denied|permission denied/i.test(error?.message || "");
        setAuthError(denied
          ? "Firebase Authentication succeeded, but Realtime Database denied access. Deploy the supplied database.rules.json and verify the database URL."
          : `Unable to load your account profile: ${error?.message || "Unknown database error"}`);
      } finally { setLoading(false); }
    }, (error) => {
      setUser(null); setAuthError(error?.message || "Authentication state could not be loaded."); setLoading(false);
    });
  }, [hydrateUser]);

  const refreshUser = useCallback(async () => {
    setLoading(true);
    try { await hydrateUser(auth?.currentUser || null); }
    finally { setLoading(false); }
  }, [hydrateUser]);

  useEffect(() => {
    if (!user) return undefined;
    const checkValidity = async () => {
      const now = Date.now();
      const startsAt = Number(user.accessStartsAt || 0);
      const expiresAt = Number(user.accessExpiresAt || 0);
      if ((startsAt && now < startsAt) || (expiresAt && now >= expiresAt)) {
        setAuthError(expiresAt && now >= expiresAt ? "Your account access has expired. Contact your administrator." : "Your account access has not started yet.");
        setUser(null);
        try { await signOut(auth); } catch (error) { console.error("Could not close expired session:", error); }
      }
    };
    const interval = window.setInterval(checkValidity, 15000);
    window.addEventListener("focus", checkValidity);
    return () => { window.clearInterval(interval); window.removeEventListener("focus", checkValidity); };
  }, [user]);

  const value = useMemo(() => ({
    user, loading, authError, clearAuthError: () => setAuthError(""), refreshUser, setUser,
  }), [user, loading, authError, refreshUser]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
