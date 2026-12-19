import React from "react";
import { Card } from "../../../../components/componentRegistry";

export default function PettyCashReportSummary() {
  return (
    <Card title="Petty Cash Report summary">
      <p className="mb-0">Petty cash ledger and balance history.</p>
      <p className="small text-muted mt-2 mb-0">Live report data will be connected to the Restaurant-Admin database during implementation.</p>
    </Card>
  );
}
