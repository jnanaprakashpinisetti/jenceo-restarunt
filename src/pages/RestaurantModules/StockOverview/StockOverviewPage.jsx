import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import StockOverviewForm from "./components/StockOverviewForm";
import StockOverviewTable from "./components/StockOverviewTable";

export default function StockOverviewPage() {
  return (
    <ModulePageScaffold title="Stock Overview" purpose="Review real-time stock quantities and valuation.">
      <StockOverviewForm />
      <div className="mt-3"><StockOverviewTable /></div>
    </ModulePageScaffold>
  );
}
