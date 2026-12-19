import { hasPermission } from "../authorization/permissionService";
import { modulePermission } from "../authorization/permissions";
import { normalizeRoleId } from "../authorization/roles";

function filterNodes(nodes, role, explicit, rolePermissions) {
  return (nodes || []).reduce((visible, node) => {
    const children = filterNodes(node.children, role, explicit, rolePermissions);
    const permitted = hasPermission(
      role,
      modulePermission(node.id, "view"),
      explicit,
      rolePermissions
    );
    if (node.path ? permitted : (permitted || children.length > 0)) {
      visible.push({ ...node, children });
    }
    return visible;
  }, []);
}

/**
 * Client-side navigation visibility only.
 * Firebase Realtime Database and Storage rules remain the security boundary.
 */
export function getVisibleNavigation(groups, user) {
  const role = normalizeRoleId(user?.role);
  if (!role) return [];
  const rolePermissions = user?.rolePermissions || {};
  const explicit = user?.permissionOverrides || {};
  return filterNodes(groups, role, explicit, rolePermissions);
}
