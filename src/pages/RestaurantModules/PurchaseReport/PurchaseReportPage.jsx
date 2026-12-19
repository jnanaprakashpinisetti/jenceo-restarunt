import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import PurchaseReportFilters from "./components/PurchaseReportFilters";
import PurchaseReportSummary from "./components/PurchaseReportSummary";

export default function PurchaseReportPage() {
  return (
    <ModulePageScaffold title="Purchase Report" purpose="Supplier-wise purchase analysis.">
      <PurchaseReportFilters />
      <div className="mt-3"><PurchaseReportSummary /></div>
    </ModulePageScaffold>
  );
}
