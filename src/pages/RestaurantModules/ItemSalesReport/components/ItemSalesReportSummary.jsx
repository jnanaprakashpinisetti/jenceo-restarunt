import React from "react";
import { Card } from "../../../../components/componentRegistry";

export default function ItemSalesReportSummary() {
  return (
    <Card title="Item-wise Sales summary">
      <p className="mb-0">Best-selling and least-selling items.</p>
      <p className="small text-muted mt-2 mb-0">Live report data will be connected to the Restaurant-Admin database during implementation.</p>
    </Card>
  );
}
