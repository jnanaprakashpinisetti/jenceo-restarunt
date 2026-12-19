import React from "react";
import { Card } from "../../../../components/componentRegistry";

export default function BusinessAnalyticsSummary() {
  return (
    <Card title="Business Analytics summary">
      <p className="mb-0">Trend charts, best-selling items, margins and footfall analysis.</p>
      <p className="small text-muted mt-2 mb-0">Live report data will be connected to the Restaurant-Admin database during implementation.</p>
    </Card>
  );
}
