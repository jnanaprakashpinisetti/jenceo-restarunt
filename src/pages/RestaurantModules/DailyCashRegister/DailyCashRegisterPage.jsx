import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import DailyCashRegisterForm from "./components/DailyCashRegisterForm";
import DailyCashRegisterTable from "./components/DailyCashRegisterTable";

export default function DailyCashRegisterPage() {
  return (
    <ModulePageScaffold title="Daily Cash Register" purpose="Manage daily cash book, collections and closing reconciliation.">
      <DailyCashRegisterForm />
      <div className="mt-3"><DailyCashRegisterTable /></div>
    </ModulePageScaffold>
  );
}
