import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import ExternalEmployeesForm from "./components/ExternalEmployeesForm";
import ExternalEmployeesTable from "./components/ExternalEmployeesTable";

export default function ExternalEmployeesPage() {
  return (
    <ModulePageScaffold title="External Employees" purpose="Contract, temporary and daily-wage staff.">
      <ExternalEmployeesForm />
      <div className="mt-3"><ExternalEmployeesTable /></div>
    </ModulePageScaffold>
  );
}
