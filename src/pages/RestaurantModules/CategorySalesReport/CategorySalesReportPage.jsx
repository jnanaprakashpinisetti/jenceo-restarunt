import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import CategorySalesReportFilters from "./components/CategorySalesReportFilters";
import CategorySalesReportSummary from "./components/CategorySalesReportSummary";

export default function CategorySalesReportPage() {
  return (
    <ModulePageScaffold title="Category-wise Sales" purpose="Sales split by Biriyani, catering and 3rd-party channels.">
      <CategorySalesReportFilters />
      <div className="mt-3"><CategorySalesReportSummary /></div>
    </ModulePageScaffold>
  );
}
