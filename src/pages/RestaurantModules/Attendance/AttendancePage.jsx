import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import AttendanceForm from "./components/AttendanceForm";
import AttendanceTable from "./components/AttendanceTable";

export default function AttendancePage() {
  return (
    <ModulePageScaffold title="Attendance" purpose="Daily attendance, check-in and check-out.">
      <AttendanceForm />
      <div className="mt-3"><AttendanceTable /></div>
    </ModulePageScaffold>
  );
}
