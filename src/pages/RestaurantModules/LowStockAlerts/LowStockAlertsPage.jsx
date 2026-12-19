import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import LowStockAlertsForm from "./components/LowStockAlertsForm";
import LowStockAlertsTable from "./components/LowStockAlertsTable";

export default function LowStockAlertsPage() {
  return (
    <ModulePageScaffold title="Low Stock Alert" purpose="Monitor minimum stock thresholds and reorder alerts.">
      <LowStockAlertsForm />
      <div className="mt-3"><LowStockAlertsTable /></div>
    </ModulePageScaffold>
  );
}
