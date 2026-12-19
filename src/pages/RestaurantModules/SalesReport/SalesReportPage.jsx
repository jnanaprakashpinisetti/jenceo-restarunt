import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import SalesReportFilters from "./components/SalesReportFilters";
import SalesReportSummary from "./components/SalesReportSummary";

export default function SalesReportPage() {
  return (
    <ModulePageScaffold title="Sales Report" purpose="Daily, weekly and monthly sales.">
      <SalesReportFilters />
      <div className="mt-3"><SalesReportSummary /></div>
    </ModulePageScaffold>
  );
}
