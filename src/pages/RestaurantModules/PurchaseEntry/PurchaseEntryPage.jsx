import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import PurchaseEntryForm from "./components/PurchaseEntryForm";
import PurchaseEntryTable from "./components/PurchaseEntryTable";

export default function PurchaseEntryPage() {
  return (
    <ModulePageScaffold title="Purchase Entry" purpose="Record goods received from suppliers.">
      <PurchaseEntryForm />
      <div className="mt-3"><PurchaseEntryTable /></div>
    </ModulePageScaffold>
  );
}
