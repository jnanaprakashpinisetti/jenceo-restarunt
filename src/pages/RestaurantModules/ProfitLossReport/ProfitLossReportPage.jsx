import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import ProfitLossReportFilters from "./components/ProfitLossReportFilters";
import ProfitLossReportSummary from "./components/ProfitLossReportSummary";

export default function ProfitLossReportPage() {
  return (
    <ModulePageScaffold title="Profit & Loss Report" purpose="Revenue, cost and expense performance.">
      <ProfitLossReportFilters />
      <div className="mt-3"><ProfitLossReportSummary /></div>
    </ModulePageScaffold>
  );
}
