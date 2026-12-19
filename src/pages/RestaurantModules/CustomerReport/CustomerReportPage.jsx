import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import CustomerReportFilters from "./components/CustomerReportFilters";
import CustomerReportSummary from "./components/CustomerReportSummary";

export default function CustomerReportPage() {
  return (
    <ModulePageScaffold title="Customer Report" purpose="New, repeat and active customer analysis.">
      <CustomerReportFilters />
      <div className="mt-3"><CustomerReportSummary /></div>
    </ModulePageScaffold>
  );
}
