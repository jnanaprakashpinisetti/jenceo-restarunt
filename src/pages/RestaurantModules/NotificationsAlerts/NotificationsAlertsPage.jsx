import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import NotificationsAlertsForm from "./components/NotificationsAlertsForm";
import NotificationsAlertsTable from "./components/NotificationsAlertsTable";

export default function NotificationsAlertsPage() {
  return (
    <ModulePageScaffold title="Notifications / Alerts" purpose="Low stock, pending payments, expiry and attendance alerts.">
      <NotificationsAlertsForm />
      <div className="mt-3"><NotificationsAlertsTable /></div>
    </ModulePageScaffold>
  );
}
