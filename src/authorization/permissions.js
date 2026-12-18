export const MODULE_IDS = Object.freeze(["dashboard","orders","live-orders","order-history","quotations","invoices","customers","online-orders","products","categories","modifiers","pricing","availability","kitchen","delivery","dispatch","tables","inventory","stock-movements","suppliers","purchase-orders","recipes","wastage","expenses","investments","cashbook","payments","taxes","financial-reports","employees","attendance","payroll","leave","roles","branches","branch-performance","campaigns","loyalty","feedback","customer-segments","reports","audit","website","integrations","settings","users"]);
export const MODULE_ACTIONS = Object.freeze(["view", "create", "edit", "delete", "export", "print", "manage"]);
export const modulePermission = (moduleId, action = "view") => `${moduleId}.${action}`;

const LEGACY_PERMISSIONS = {
  DASHBOARD_VIEW: "dashboard.view",
  USERS_VIEW: "admin.view",
  USERS_CREATE: "admin.create",
  USERS_UPDATE: "admin.edit",
  USERS_DELETE: "admin.delete",
  ROLES_VIEW: "admin.view",
  ROLES_MANAGE: "admin.manage",
  SETTINGS_MANAGE: "website-management.manage",
  REPORTS_VIEW: "reports.view",
  REPORTS_EXPORT: "reports.export",
  FINANCE_VIEW: "donations.view",
  FINANCE_CREATE: "donations.create",
  FINANCE_APPROVE: "approvals.manage",
  AUDIT_VIEW: "login-tracker.view",
  SHARE: "records.share",
  USER_HISTORY_VIEW: "admin.history",
  QR_SCAN: "qr-tools.scan",
  QR_VALIDATE: "qr-tools.validate",
};
export const PERMISSIONS = Object.freeze({
  ...LEGACY_PERMISSIONS,
  ...Object.fromEntries(MODULE_IDS.flatMap((moduleId) =>
    MODULE_ACTIONS.map((action) => [`${moduleId.toUpperCase().replace(/-/g, "_")}_${action.toUpperCase()}`, modulePermission(moduleId, action)])
  )),
});
export const PERMISSION_GROUPS = [
 {label:"Sales & Orders",permissions:["orders","live-orders","order-history","quotations","invoices","customers","online-orders"].flatMap(id=>MODULE_ACTIONS.map(a=>modulePermission(id,a)))},
 {label:"Menu, Kitchen & Delivery",permissions:["products","categories","modifiers","pricing","availability","kitchen","delivery","dispatch","tables"].flatMap(id=>MODULE_ACTIONS.map(a=>modulePermission(id,a)))},
 {label:"Inventory & Finance",permissions:["inventory","stock-movements","suppliers","purchase-orders","recipes","wastage","expenses","investments","cashbook","payments","taxes","financial-reports"].flatMap(id=>MODULE_ACTIONS.map(a=>modulePermission(id,a)))},
 {label:"People, Branches & Marketing",permissions:["employees","attendance","payroll","leave","branches","branch-performance","campaigns","loyalty","feedback","customer-segments"].flatMap(id=>MODULE_ACTIONS.map(a=>modulePermission(id,a)))},
 {label:"Administration",permissions:["dashboard","reports","audit","website","integrations","settings","users","roles"].flatMap(id=>MODULE_ACTIONS.map(a=>modulePermission(id,a)))}
];
