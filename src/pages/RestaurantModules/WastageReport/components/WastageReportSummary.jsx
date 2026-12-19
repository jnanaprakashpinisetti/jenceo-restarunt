import React from "react";
import { Card } from "../../../../components/componentRegistry";

export default function WastageReportSummary() {
  return (
    <Card title="Wastage Report summary">
      <p className="mb-0">Wastage cost, quantity and reason analysis.</p>
      <p className="small text-muted mt-2 mb-0">Live report data will be connected to the Restaurant-Admin database during implementation.</p>
    </Card>
  );
}
