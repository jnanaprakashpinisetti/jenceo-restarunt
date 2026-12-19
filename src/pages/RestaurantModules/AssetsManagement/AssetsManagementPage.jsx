import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import AssetsManagementForm from "./components/AssetsManagementForm";
import AssetsManagementTable from "./components/AssetsManagementTable";

export default function AssetsManagementPage() {
  return (
    <ModulePageScaffold title="Assets Management" purpose="Equipment, furniture and kitchen asset register.">
      <AssetsManagementForm />
      <div className="mt-3"><AssetsManagementTable /></div>
    </ModulePageScaffold>
  );
}
