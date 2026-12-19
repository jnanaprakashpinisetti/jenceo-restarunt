import React from "react";
import { Card } from "../../../../components/componentRegistry";

export default function LowStockAlertsForm() {
  return (
    <Card title="Low Stock Alert form">
      <p className="mb-0">Monitor minimum stock thresholds and reorder alerts.</p>
      <p className="small text-muted mt-2 mb-0">Form fields, validation and save actions will be implemented in this module phase.</p>
    </Card>
  );
}
