import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import LeaveManagementForm from "./components/LeaveManagementForm";
import LeaveManagementTable from "./components/LeaveManagementTable";

export default function LeaveManagementPage() {
  return (
    <ModulePageScaffold title="Leave Management" purpose="Leave requests, approvals and balances.">
      <LeaveManagementForm />
      <div className="mt-3"><LeaveManagementTable /></div>
    </ModulePageScaffold>
  );
}
