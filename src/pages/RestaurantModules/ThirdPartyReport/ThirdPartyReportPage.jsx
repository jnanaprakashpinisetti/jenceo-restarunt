import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import ThirdPartyReportFilters from "./components/ThirdPartyReportFilters";
import ThirdPartyReportSummary from "./components/ThirdPartyReportSummary";

export default function ThirdPartyReportPage() {
  return (
    <ModulePageScaffold title="3rd Party Report" purpose="Aggregator-wise sales, commission and settlements.">
      <ThirdPartyReportFilters />
      <div className="mt-3"><ThirdPartyReportSummary /></div>
    </ModulePageScaffold>
  );
}
