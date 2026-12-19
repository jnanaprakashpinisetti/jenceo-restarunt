import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import GstTaxReportFilters from "./components/GstTaxReportFilters";
import GstTaxReportSummary from "./components/GstTaxReportSummary";

export default function GstTaxReportPage() {
  return (
    <ModulePageScaffold title="GST / Tax Report" purpose="Taxable sales, GST summaries and filing data.">
      <GstTaxReportFilters />
      <div className="mt-3"><GstTaxReportSummary /></div>
    </ModulePageScaffold>
  );
}
