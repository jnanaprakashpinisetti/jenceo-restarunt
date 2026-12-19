import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import WasteSpoilageReportFilters from "./components/WasteSpoilageReportFilters";
import WasteSpoilageReportSummary from "./components/WasteSpoilageReportSummary";

export default function WasteSpoilageReportPage() {
  return (
    <ModulePageScaffold title="Waste & Spoilage Report" purpose="Food spoilage and waste trend analysis.">
      <WasteSpoilageReportFilters />
      <div className="mt-3"><WasteSpoilageReportSummary /></div>
    </ModulePageScaffold>
  );
}
