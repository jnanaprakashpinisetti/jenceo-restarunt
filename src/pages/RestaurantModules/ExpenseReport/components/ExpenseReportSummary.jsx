import React from "react";
import { Card } from "../../../../components/componentRegistry";

export default function ExpenseReportSummary() {
  return (
    <Card title="Expense Report summary">
      <p className="mb-0">Category-wise operational expenses.</p>
      <p className="small text-muted mt-2 mb-0">Live report data will be connected to the Restaurant-Admin database during implementation.</p>
    </Card>
  );
}
