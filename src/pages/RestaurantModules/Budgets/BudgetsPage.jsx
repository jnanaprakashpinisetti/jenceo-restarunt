import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import BudgetsForm from "./components/BudgetsForm";
import BudgetsTable from "./components/BudgetsTable";

export default function BudgetsPage() {
  return (
    <ModulePageScaffold title="Budgets" purpose="Plan monthly and annual budgets.">
      <BudgetsForm />
      <div className="mt-3"><BudgetsTable /></div>
    </ModulePageScaffold>
  );
}
