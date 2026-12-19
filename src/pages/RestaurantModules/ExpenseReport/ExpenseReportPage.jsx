import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import ExpenseReportFilters from "./components/ExpenseReportFilters";
import ExpenseReportSummary from "./components/ExpenseReportSummary";

export default function ExpenseReportPage() {
  return (
    <ModulePageScaffold title="Expense Report" purpose="Category-wise operational expenses.">
      <ExpenseReportFilters />
      <div className="mt-3"><ExpenseReportSummary /></div>
    </ModulePageScaffold>
  );
}
