import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import PettyCashForm from "./components/PettyCashForm";
import PettyCashTable from "./components/PettyCashTable";

export default function PettyCashPage() {
  return (
    <ModulePageScaffold title="Petty Cash" purpose="Manage daily petty cash entries and balances.">
      <PettyCashForm />
      <div className="mt-3"><PettyCashTable /></div>
    </ModulePageScaffold>
  );
}
