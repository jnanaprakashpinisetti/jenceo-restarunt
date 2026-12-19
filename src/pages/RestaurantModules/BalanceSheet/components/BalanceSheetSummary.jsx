import React from "react";
import { Card } from "../../../../components/componentRegistry";

export default function BalanceSheetSummary() {
  return (
    <Card title="Balance Sheet summary">
      <p className="mb-0">Review assets, liabilities and equity.</p>
      <p className="small text-muted mt-2 mb-0">Live report data will be connected to the Restaurant-Admin database during implementation.</p>
    </Card>
  );
}
