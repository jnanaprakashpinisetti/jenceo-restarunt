import React from "react";
import { Card } from "../../../../components/componentRegistry";

export default function WasteSpoilageReportSummary() {
  return (
    <Card title="Waste & Spoilage Report summary">
      <p className="mb-0">Food spoilage and waste trend analysis.</p>
      <p className="small text-muted mt-2 mb-0">Live report data will be connected to the Restaurant-Admin database during implementation.</p>
    </Card>
  );
}
