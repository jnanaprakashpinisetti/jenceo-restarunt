import React from "react";
import { Card } from "../../../../components/componentRegistry";

export default function ReportsHubSummary() {
  return (
    <Card title="Reports summary">
      <p className="mb-0">Central hub for operational and financial reports.</p>
      <p className="small text-muted mt-2 mb-0">Live report data will be connected to the Restaurant-Admin database during implementation.</p>
    </Card>
  );
}
