import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import PurchasesForm from "./components/PurchasesForm";
import PurchasesTable from "./components/PurchasesTable";

export default function PurchasesPage() {
  return (
    <ModulePageScaffold title="Purchases" purpose="Record purchases linked to suppliers and inventory.">
      <PurchasesForm />
      <div className="mt-3"><PurchasesTable /></div>
    </ModulePageScaffold>
  );
}
