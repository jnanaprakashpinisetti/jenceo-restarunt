import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import LogisticsForm from "./components/LogisticsForm";
import LogisticsTable from "./components/LogisticsTable";

export default function LogisticsPage() {
  return (
    <ModulePageScaffold title="Logistics" purpose="Delivery, transport and dispatch tracking.">
      <LogisticsForm />
      <div className="mt-3"><LogisticsTable /></div>
    </ModulePageScaffold>
  );
}
