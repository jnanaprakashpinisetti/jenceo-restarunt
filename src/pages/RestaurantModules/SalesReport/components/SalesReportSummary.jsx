import React from "react";
import { Card } from "../../../../components/componentRegistry";

export default function SalesReportSummary() {
  return (
    <Card title="Sales Report summary">
      <p className="mb-0">Daily, weekly and monthly sales.</p>
      <p className="small text-muted mt-2 mb-0">Live report data will be connected to the Restaurant-Admin database during implementation.</p>
    </Card>
  );
}
