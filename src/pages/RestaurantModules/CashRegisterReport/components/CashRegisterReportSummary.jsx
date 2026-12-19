import React from "react";
import { Card } from "../../../../components/componentRegistry";

export default function CashRegisterReportSummary() {
  return (
    <Card title="Cash Register Report summary">
      <p className="mb-0">Daily cash in, cash out and closing balances.</p>
      <p className="small text-muted mt-2 mb-0">Live report data will be connected to the Restaurant-Admin database during implementation.</p>
    </Card>
  );
}
