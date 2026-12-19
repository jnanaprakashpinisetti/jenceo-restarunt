import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import AdvancesForm from "./components/AdvancesForm";
import AdvancesTable from "./components/AdvancesTable";

export default function AdvancesPage() {
  return (
    <ModulePageScaffold title="Advances" purpose="Salary advances, recovery schedules and balances.">
      <AdvancesForm />
      <div className="mt-3"><AdvancesTable /></div>
    </ModulePageScaffold>
  );
}
