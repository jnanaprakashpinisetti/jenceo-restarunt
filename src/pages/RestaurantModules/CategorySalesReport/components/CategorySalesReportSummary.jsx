import React from "react";
import { Card } from "../../../../components/componentRegistry";

export default function CategorySalesReportSummary() {
  return (
    <Card title="Category-wise Sales summary">
      <p className="mb-0">Sales split by Biriyani, catering and 3rd-party channels.</p>
      <p className="small text-muted mt-2 mb-0">Live report data will be connected to the Restaurant-Admin database during implementation.</p>
    </Card>
  );
}
