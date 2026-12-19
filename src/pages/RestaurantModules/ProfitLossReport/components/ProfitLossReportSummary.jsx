import React from "react";
import { Card } from "../../../../components/componentRegistry";

export default function ProfitLossReportSummary() {
  return (
    <Card title="Profit & Loss Report summary">
      <p className="mb-0">Revenue, cost and expense performance.</p>
      <p className="small text-muted mt-2 mb-0">Live report data will be connected to the Restaurant-Admin database during implementation.</p>
    </Card>
  );
}
