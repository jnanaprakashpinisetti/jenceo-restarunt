import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import CateringOrdersForm from "./components/CateringOrdersForm";
import CateringOrdersTable from "./components/CateringOrdersTable";

export default function CateringOrdersPage() {
  return (
    <ModulePageScaffold title="Catering" purpose="Manage event and function catering orders.">
      <CateringOrdersForm />
      <div className="mt-3"><CateringOrdersTable /></div>
    </ModulePageScaffold>
  );
}
