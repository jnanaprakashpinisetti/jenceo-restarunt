import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import AttendanceReportFilters from "./components/AttendanceReportFilters";
import AttendanceReportSummary from "./components/AttendanceReportSummary";

export default function AttendanceReportPage() {
  return (
    <ModulePageScaffold title="Attendance Report" purpose="Staff attendance and absence summary.">
      <AttendanceReportFilters />
      <div className="mt-3"><AttendanceReportSummary /></div>
    </ModulePageScaffold>
  );
}
