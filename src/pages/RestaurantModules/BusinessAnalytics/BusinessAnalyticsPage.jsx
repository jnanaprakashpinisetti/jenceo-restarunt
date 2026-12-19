import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import BusinessAnalyticsFilters from "./components/BusinessAnalyticsFilters";
import BusinessAnalyticsSummary from "./components/BusinessAnalyticsSummary";

export default function BusinessAnalyticsPage() {
  return (
    <ModulePageScaffold title="Business Analytics" purpose="Trend charts, best-selling items, margins and footfall analysis.">
      <BusinessAnalyticsFilters />
      <div className="mt-3"><BusinessAnalyticsSummary /></div>
    </ModulePageScaffold>
  );
}
