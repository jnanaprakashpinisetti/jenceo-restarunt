import React from "react";
import { Card } from "../../../../components/componentRegistry";

export default function ProfitLossSummary() {
  return (
    <Card title="Profit and Loss summary">
      <p className="mb-0">Review revenue, costs and profitability.</p>
      <p className="small text-muted mt-2 mb-0">Live report data will be connected to the Restaurant-Admin database during implementation.</p>
    </Card>
  );
}
