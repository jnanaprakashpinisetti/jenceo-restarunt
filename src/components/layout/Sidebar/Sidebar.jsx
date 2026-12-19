import React, { useMemo, useState, useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { NAVIGATION } from "../../../navigation/navigationConfig";
import { getVisibleNavigation } from "../../../navigation/navigationPermissions";
import { useAuth } from "../../../hooks/useAuth";

function SidebarGroup({ group, expanded, onToggle, onNavigate }) {
  const location = useLocation();
  const isExpanded = expanded || group.children.some((item) => location.pathname === item.path);

  return (
    <section className={`admin-sidebar__group ${isExpanded ? "is-expanded" : ""}`}>
      <button
        type="button"
        className="admin-sidebar__group-trigger"
        aria-expanded={isExpanded}
        onClick={onToggle}
      >
        <i className={`bi ${group.icon}`} aria-hidden="true" />
        <span>{group.label}</span>
        <i className={`bi bi-chevron-${isExpanded ? "down" : "right"} admin-sidebar__chevron`} aria-hidden="true" />
      </button>
      {isExpanded && (
        <div className="admin-sidebar__submenu">
          {group.children.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              onClick={onNavigate}
              className={({ isActive }) => `admin-sidebar__link ${isActive ? "is-active" : ""}`}
              title={item.label}
            >
              <i className={`bi ${item.icon || "bi-dot"}`} aria-hidden="true" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      )}
    </section>
  );
}

function SidebarStandaloneLink({ item, onNavigate }) {
  return (
    <NavLink
      to={item.path}
      onClick={onNavigate}
      className={({ isActive }) => `admin-sidebar__group-trigger admin-sidebar__standalone-link ${isActive ? "is-active" : ""}`}
      title={item.label}
    >
      <i className={`bi ${item.icon || "bi-dot"}`} aria-hidden="true" />
      <span>{item.label}</span>
    </NavLink>
  );
}

export default function Sidebar({ open = false, onClose }) {
  const { user } = useAuth();
  const location = useLocation();
  const visibleNavigation = useMemo(() => getVisibleNavigation(NAVIGATION, user), [user]);
  const [expandedGroups, setExpandedGroups] = useState(["overview", "sales-orders"]);

  const toggleGroup = (id) => setExpandedGroups((current) =>
    current.includes(id) ? current.filter((value) => value !== id) : [...current, id]
  );

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  useEffect(() => { onCloseRef.current?.(); }, [location.pathname]);

  return (
    <>
      <button
        type="button"
        className={`admin-sidebar-backdrop ${open ? "is-visible" : ""}`}
        aria-label="Close navigation"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />
      <aside id="admin-primary-navigation" className={`admin-sidebar ${open ? "is-open" : ""}`}>
        <div className="admin-sidebar__brand">
          <span className="admin-sidebar__logo">R</span>
          <span>Restaurant Admin</span>
          <button type="button" className="admin-sidebar__mobile-close" aria-label="Close navigation" onClick={onClose}>
            <i className="bi bi-x-lg" />
          </button>
        </div>
        <nav className="admin-sidebar__nav" aria-label="Main navigation">
          <div className="admin-sidebar__label">WORKSPACE</div>
          {visibleNavigation.map((item) =>
            item.path ? (
              <SidebarStandaloneLink key={item.id} item={item} onNavigate={onClose} />
            ) : (
              <SidebarGroup
                key={item.id}
                group={item}
                expanded={expandedGroups.includes(item.id)}
                onToggle={() => toggleGroup(item.id)}
                onNavigate={onClose}
              />
            )
          )}
        </nav>
        <div className="admin-sidebar__footer">Restaurant Management Portal</div>
      </aside>
    </>
  );
}
