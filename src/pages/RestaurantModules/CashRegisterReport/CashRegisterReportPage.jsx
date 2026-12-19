import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import CashRegisterReportFilters from "./components/CashRegisterReportFilters";
import CashRegisterReportSummary from "./components/CashRegisterReportSummary";

export default function CashRegisterReportPage() {
  return (
    <ModulePageScaffold title="Cash Register Report" purpose="Daily cash in, cash out and closing balances.">
      <CashRegisterReportFilters />
      <div className="mt-3"><CashRegisterReportSummary /></div>
    </ModulePageScaffold>
  );
}
