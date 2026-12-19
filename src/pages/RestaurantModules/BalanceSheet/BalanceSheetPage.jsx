import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import BalanceSheetFilters from "./components/BalanceSheetFilters";
import BalanceSheetSummary from "./components/BalanceSheetSummary";

export default function BalanceSheetPage() {
  return (
    <ModulePageScaffold title="Balance Sheet" purpose="Review assets, liabilities and equity.">
      <BalanceSheetFilters />
      <div className="mt-3"><BalanceSheetSummary /></div>
    </ModulePageScaffold>
  );
}
