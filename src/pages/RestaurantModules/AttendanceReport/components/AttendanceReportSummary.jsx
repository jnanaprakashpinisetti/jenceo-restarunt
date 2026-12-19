import React from "react";
import { Card } from "../../../../components/componentRegistry";

export default function AttendanceReportSummary() {
  return (
    <Card title="Attendance Report summary">
      <p className="mb-0">Staff attendance and absence summary.</p>
      <p className="small text-muted mt-2 mb-0">Live report data will be connected to the Restaurant-Admin database during implementation.</p>
    </Card>
  );
}
