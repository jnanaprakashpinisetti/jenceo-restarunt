import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import ExpensesForm from "./components/ExpensesForm";
import ExpensesTable from "./components/ExpensesTable";

export default function ExpensesPage() {
  return (
    <ModulePageScaffold title="Expenses" purpose="Track operational expenses and approvals.">
      <ExpensesForm />
      <div className="mt-3"><ExpensesTable /></div>
    </ModulePageScaffold>
  );
}
