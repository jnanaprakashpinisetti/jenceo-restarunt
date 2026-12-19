import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import ReusableItemsForm from "./components/ReusableItemsForm";
import ReusableItemsTable from "./components/ReusableItemsTable";

export default function ReusableItemsPage() {
  return (
    <ModulePageScaffold title="Re-Usable" purpose="Track reusable crates, containers and utensils.">
      <ReusableItemsForm />
      <div className="mt-3"><ReusableItemsTable /></div>
    </ModulePageScaffold>
  );
}
