import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import SupplierReportFilters from "./components/SupplierReportFilters";
import SupplierReportSummary from "./components/SupplierReportSummary";

export default function SupplierReportPage() {
  return (
    <ModulePageScaffold title="Supplier Report" purpose="Vendor performance and outstanding dues.">
      <SupplierReportFilters />
      <div className="mt-3"><SupplierReportSummary /></div>
    </ModulePageScaffold>
  );
}
