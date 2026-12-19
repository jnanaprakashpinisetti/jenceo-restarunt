import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import ProcurementForm from "./components/ProcurementForm";
import ProcurementTable from "./components/ProcurementTable";

export default function ProcurementPage() {
  return (
    <ModulePageScaffold title="Procurement" purpose="Purchase requisitions, approvals and receiving workflow.">
      <ProcurementForm />
      <div className="mt-3"><ProcurementTable /></div>
    </ModulePageScaffold>
  );
}
