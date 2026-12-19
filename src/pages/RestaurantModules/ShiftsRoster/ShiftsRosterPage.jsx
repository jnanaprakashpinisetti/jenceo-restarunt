import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import ShiftsRosterForm from "./components/ShiftsRosterForm";
import ShiftsRosterTable from "./components/ShiftsRosterTable";

export default function ShiftsRosterPage() {
  return (
    <ModulePageScaffold title="Shifts & Roster" purpose="Shift planning, duty roster and coverage.">
      <ShiftsRosterForm />
      <div className="mt-3"><ShiftsRosterTable /></div>
    </ModulePageScaffold>
  );
}
