import React from "react";
import { Card } from "../../../../components/componentRegistry";

export default function GstTaxReportSummary() {
  return (
    <Card title="GST / Tax Report summary">
      <p className="mb-0">Taxable sales, GST summaries and filing data.</p>
      <p className="small text-muted mt-2 mb-0">Live report data will be connected to the Restaurant-Admin database during implementation.</p>
    </Card>
  );
}
