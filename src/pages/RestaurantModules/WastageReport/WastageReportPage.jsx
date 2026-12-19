import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import WastageReportFilters from "./components/WastageReportFilters";
import WastageReportSummary from "./components/WastageReportSummary";

export default function WastageReportPage() {
  return (
    <ModulePageScaffold title="Wastage Report" purpose="Wastage cost, quantity and reason analysis.">
      <WastageReportFilters />
      <div className="mt-3"><WastageReportSummary /></div>
    </ModulePageScaffold>
  );
}
