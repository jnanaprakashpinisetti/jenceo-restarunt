import React from "react";
import { Card } from "../../../../components/componentRegistry";

export default function ThirdPartyReportSummary() {
  return (
    <Card title="3rd Party Report summary">
      <p className="mb-0">Aggregator-wise sales, commission and settlements.</p>
      <p className="small text-muted mt-2 mb-0">Live report data will be connected to the Restaurant-Admin database during implementation.</p>
    </Card>
  );
}
