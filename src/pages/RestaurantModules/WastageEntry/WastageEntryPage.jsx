import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import WastageEntryForm from "./components/WastageEntryForm";
import WastageEntryTable from "./components/WastageEntryTable";

export default function WastageEntryPage() {
  return (
    <ModulePageScaffold title="Wastage Entry" purpose="Record kitchen wastage and reasons.">
      <WastageEntryForm />
      <div className="mt-3"><WastageEntryTable /></div>
    </ModulePageScaffold>
  );
}
