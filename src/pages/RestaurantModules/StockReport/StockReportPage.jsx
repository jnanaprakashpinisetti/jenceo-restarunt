import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import StockReportFilters from "./components/StockReportFilters";
import StockReportSummary from "./components/StockReportSummary";

export default function StockReportPage() {
  return (
    <ModulePageScaffold title="Stock Report" purpose="Current stock levels and inventory valuation.">
      <StockReportFilters />
      <div className="mt-3"><StockReportSummary /></div>
    </ModulePageScaffold>
  );
}
