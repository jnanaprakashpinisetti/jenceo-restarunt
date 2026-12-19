import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import CateringReportFilters from "./components/CateringReportFilters";
import CateringReportSummary from "./components/CateringReportSummary";

export default function CateringReportPage() {
  return (
    <ModulePageScaffold title="Catering Report" purpose="Event-wise catering revenue and order status.">
      <CateringReportFilters />
      <div className="mt-3"><CateringReportSummary /></div>
    </ModulePageScaffold>
  );
}
