import { ROLES } from "./roles";
import { PERMISSIONS, MODULE_IDS, MODULE_ACTIONS, modulePermission } from "./permissions";

const ADMIN_ONLY = ["users-roles", "permissions", "audit-logs", "settings", "integrations"];
const MANAGER_MODULES = MODULE_IDS.filter((id) => !ADMIN_ONLY.includes(id));
const EMPLOYEE_MODULES = [
  "dashboard", "biriyani-orders", "catering-orders", "third-party-orders",
  "order-history", "delivery-table-management", "food-preparation",
  "kitchen-stock", "cooking-schedule", "attendance", "shifts-roster",
  "leave-management", "customer-master"
];
const CASHIER_MODULES = [
  "dashboard", "biriyani-orders", "catering-orders", "third-party-orders",
  "order-history", "quotations", "invoices", "returns-cancellations",
  "daily-cash-register", "customer-master"
];
const KITCHEN_MODULES = [
  "dashboard", "biriyani-orders", "catering-orders", "food-preparation",
  "recipe-menu-management", "kitchen-stock", "wastage-entry",
  "cooking-schedule", "stock-overview", "purchase-entry"
];

const ROLE_MODULES = {
  [ROLES.SUPER_ADMIN]: MODULE_IDS,
  [ROLES.ADMIN]: MODULE_IDS,
  [ROLES.MANAGER]: MANAGER_MODULES,
  [ROLES.EMPLOYEE]: EMPLOYEE_MODULES.filter((id) => MODULE_IDS.includes(id)),
  [ROLES.VOLUNTEER]: ["dashboard", "biriyani-orders"].filter((id) => MODULE_IDS.includes(id)),
  [ROLES.GUEST]: ["dashboard"]
};
const ROLE_ACTIONS = {
  [ROLES.SUPER_ADMIN]: MODULE_ACTIONS,
  [ROLES.ADMIN]: MODULE_ACTIONS,
  [ROLES.MANAGER]: ["view", "create", "edit", "export", "print"],
  [ROLES.EMPLOYEE]: ["view"],
  [ROLES.VOLUNTEER]: ["view"],
  [ROLES.GUEST]: ["view"]
};

export const DEFAULT_ROLE_PERMISSIONS = Object.freeze(Object.fromEntries(
  Object.values(ROLES).map((role) => [
    role,
    [
      ...ROLE_MODULES[role].flatMap((moduleId) =>
        ROLE_ACTIONS[role].map((action) => modulePermission(moduleId, action))
      ),
      ...([ROLES.SUPER_ADMIN, ROLES.ADMIN].includes(role) ? [PERMISSIONS.USER_HISTORY_VIEW] : [])
    ]
  ])
));

const LEGACY_PERMISSION_ALIASES = {
  "users.view": "users-roles.view",
  "users.create": "users-roles.create",
  "users.update": "users-roles.edit",
  "users.delete": "users-roles.delete",
  "roles.view": "users-roles.view",
  "roles.manage": "permissions.manage",
  "admin.view": "users-roles.view",
  "admin.create": "users-roles.create",
  "admin.edit": "users-roles.edit",
  "admin.delete": "users-roles.delete",
  "admin.manage": "permissions.manage",
  "finance.view": "profit-loss.view",
  "finance.create": "expenses.create",
  "finance.approve": "expenses.manage",
  "reports.view": "reports-hub.view",
  "reports.export": "reports-hub.export",
  "audit.view": "audit-logs.view",
  "website-management.manage": "website-content.manage",
  "records.share": "reports-hub.export"
};

export function hasPermission(role, permission, explicitPermissions = {}, rolePermissions = {}) {
  if (!role || !permission) return false;
  if (role === ROLES.SUPER_ADMIN) return true;
  if (role === ROLES.GUEST && !String(permission).endsWith(".view")) return false;
  const canonical = LEGACY_PERMISSION_ALIASES[permission];
  const reverseAliases = Object.entries(LEGACY_PERMISSION_ALIASES)
    .filter(([, target]) => target === permission).map(([legacy]) => legacy);
  const candidates = [permission, canonical, ...reverseAliases].filter(Boolean);
  if (candidates.some((key) => explicitPermissions?.deny?.includes(key))) return false;
  if (candidates.some((key) => explicitPermissions?.allow?.includes(key))) return true;
  const configured = rolePermissions?.[role]?.permissions || rolePermissions?.[role];
  const allowed = Array.isArray(configured) ? configured : DEFAULT_ROLE_PERMISSIONS[role] || [];
  return candidates.some((key) => allowed.includes(key));
}

export function getPermissionsForRole(role, rolePermissions = {}) {
  if (role === ROLES.SUPER_ADMIN) return [...DEFAULT_ROLE_PERMISSIONS[role]];
  const configured = rolePermissions?.[role]?.permissions || rolePermissions?.[role];
  return [...(Array.isArray(configured) ? configured : DEFAULT_ROLE_PERMISSIONS[role] || [])];
}
