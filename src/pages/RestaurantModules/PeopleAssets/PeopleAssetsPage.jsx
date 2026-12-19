import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import PeopleAssetsForm from "./components/PeopleAssetsForm";
import PeopleAssetsTable from "./components/PeopleAssetsTable";

export default function PeopleAssetsPage() {
  return (
    <ModulePageScaffold title="Assets" purpose="Company assets assigned to employees.">
      <PeopleAssetsForm />
      <div className="mt-3"><PeopleAssetsTable /></div>
    </ModulePageScaffold>
  );
}
