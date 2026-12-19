import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import ItemSalesReportFilters from "./components/ItemSalesReportFilters";
import ItemSalesReportSummary from "./components/ItemSalesReportSummary";

export default function ItemSalesReportPage() {
  return (
    <ModulePageScaffold title="Item-wise Sales" purpose="Best-selling and least-selling items.">
      <ItemSalesReportFilters />
      <div className="mt-3"><ItemSalesReportSummary /></div>
    </ModulePageScaffold>
  );
}
