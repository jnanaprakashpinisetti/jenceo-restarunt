import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import InvestmentsForm from "./components/InvestmentsForm";
import InvestmentsTable from "./components/InvestmentsTable";

export default function InvestmentsPage() {
  return (
    <ModulePageScaffold title="Investments" purpose="Track capital invested, contributions and ROI.">
      <InvestmentsForm />
      <div className="mt-3"><InvestmentsTable /></div>
    </ModulePageScaffold>
  );
}
