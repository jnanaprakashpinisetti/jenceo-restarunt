import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import EmployeesForm from "./components/EmployeesForm";
import EmployeesTable from "./components/EmployeesTable";

export default function EmployeesPage() {
  return (
    <ModulePageScaffold title="Employees" purpose="Full-time employee master and employment records.">
      <EmployeesForm />
      <div className="mt-3"><EmployeesTable /></div>
    </ModulePageScaffold>
  );
}
