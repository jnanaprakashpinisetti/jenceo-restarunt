import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import StaffMaintenanceForm from "./components/StaffMaintenanceForm";
import StaffMaintenanceTable from "./components/StaffMaintenanceTable";

export default function StaffMaintenancePage() {
  return (
    <ModulePageScaffold title="Maintenance" purpose="Staff quarters and facilities maintenance records.">
      <StaffMaintenanceForm />
      <div className="mt-3"><StaffMaintenanceTable /></div>
    </ModulePageScaffold>
  );
}
