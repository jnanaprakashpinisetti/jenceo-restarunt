import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import MaintenanceRequestsForm from "./components/MaintenanceRequestsForm";
import MaintenanceRequestsTable from "./components/MaintenanceRequestsTable";

export default function MaintenanceRequestsPage() {
  return (
    <ModulePageScaffold title="Maintenance Requests" purpose="Repairs, plumbing, electrical and service requests.">
      <MaintenanceRequestsForm />
      <div className="mt-3"><MaintenanceRequestsTable /></div>
    </ModulePageScaffold>
  );
}
