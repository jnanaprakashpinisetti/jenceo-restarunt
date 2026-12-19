import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import WasteInfoForm from "./components/WasteInfoForm";
import WasteInfoTable from "./components/WasteInfoTable";

export default function WasteInfoPage() {
  return (
    <ModulePageScaffold title="Waste Info" purpose="Track spoilage, wastage quantities and costs.">
      <WasteInfoForm />
      <div className="mt-3"><WasteInfoTable /></div>
    </ModulePageScaffold>
  );
}
