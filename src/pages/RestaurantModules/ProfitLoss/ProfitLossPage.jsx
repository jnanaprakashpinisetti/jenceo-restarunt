import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import ProfitLossFilters from "./components/ProfitLossFilters";
import ProfitLossSummary from "./components/ProfitLossSummary";

export default function ProfitLossPage() {
  return (
    <ModulePageScaffold title="Profit and Loss" purpose="Review revenue, costs and profitability.">
      <ProfitLossFilters />
      <div className="mt-3"><ProfitLossSummary /></div>
    </ModulePageScaffold>
  );
}
