import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import BiriyaniOrdersForm from "./components/BiriyaniOrdersForm";
import BiriyaniOrdersTable from "./components/BiriyaniOrdersTable";

export default function BiriyaniOrdersPage() {
  return (
    <ModulePageScaffold title="Biriyani" purpose="Track biriyani orders, batch quantities and fulfilment.">
      <BiriyaniOrdersForm />
      <div className="mt-3"><BiriyaniOrdersTable /></div>
    </ModulePageScaffold>
  );
}
