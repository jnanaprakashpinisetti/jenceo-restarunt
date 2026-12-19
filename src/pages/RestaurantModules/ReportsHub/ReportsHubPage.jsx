import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import ReportsHubFilters from "./components/ReportsHubFilters";
import ReportsHubSummary from "./components/ReportsHubSummary";

export default function ReportsHubPage() {
  return (
    <ModulePageScaffold title="Reports" purpose="Central hub for operational and financial reports.">
      <ReportsHubFilters />
      <div className="mt-3"><ReportsHubSummary /></div>
    </ModulePageScaffold>
  );
}
