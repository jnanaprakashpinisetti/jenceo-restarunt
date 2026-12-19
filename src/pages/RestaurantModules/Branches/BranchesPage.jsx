import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import BranchesForm from "./components/BranchesForm";
import BranchesTable from "./components/BranchesTable";

export default function BranchesPage() {
  return (
    <ModulePageScaffold title="Branches" purpose="Restaurant branch profiles and operating details.">
      <BranchesForm />
      <div className="mt-3"><BranchesTable /></div>
    </ModulePageScaffold>
  );
}
