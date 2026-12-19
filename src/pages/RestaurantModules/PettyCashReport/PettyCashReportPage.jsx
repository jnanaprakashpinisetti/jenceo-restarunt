import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import PettyCashReportFilters from "./components/PettyCashReportFilters";
import PettyCashReportSummary from "./components/PettyCashReportSummary";

export default function PettyCashReportPage() {
  return (
    <ModulePageScaffold title="Petty Cash Report" purpose="Petty cash ledger and balance history.">
      <PettyCashReportFilters />
      <div className="mt-3"><PettyCashReportSummary /></div>
    </ModulePageScaffold>
  );
}
