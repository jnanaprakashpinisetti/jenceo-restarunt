import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import SalaryReportFilters from "./components/SalaryReportFilters";
import SalaryReportSummary from "./components/SalaryReportSummary";

export default function SalaryReportPage() {
  return (
    <ModulePageScaffold title="Salary Report" purpose="Payroll and salary summary.">
      <SalaryReportFilters />
      <div className="mt-3"><SalaryReportSummary /></div>
    </ModulePageScaffold>
  );
}
