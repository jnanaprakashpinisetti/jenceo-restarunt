import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import SalariesForm from "./components/SalariesForm";
import SalariesTable from "./components/SalariesTable";

export default function SalariesPage() {
  return (
    <ModulePageScaffold title="Salaries" purpose="Payroll calculations, salary processing and payslips.">
      <SalariesForm />
      <div className="mt-3"><SalariesTable /></div>
    </ModulePageScaffold>
  );
}
