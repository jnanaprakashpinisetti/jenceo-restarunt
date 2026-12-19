import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import SuppliersForm from "./components/SuppliersForm";
import SuppliersTable from "./components/SuppliersTable";

export default function SuppliersPage() {
  return (
    <ModulePageScaffold title="Suppliers" purpose="Manage all ingredient, grocery and packaging suppliers.">
      <SuppliersForm />
      <div className="mt-3"><SuppliersTable /></div>
    </ModulePageScaffold>
  );
}
