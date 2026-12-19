import React from "react";
import { Card } from "../../../../components/componentRegistry";

export default function SupplierReportSummary() {
  return (
    <Card title="Supplier Report summary">
      <p className="mb-0">Vendor performance and outstanding dues.</p>
      <p className="small text-muted mt-2 mb-0">Live report data will be connected to the Restaurant-Admin database during implementation.</p>
    </Card>
  );
}
