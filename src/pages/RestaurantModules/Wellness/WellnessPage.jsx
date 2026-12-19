import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import WellnessForm from "./components/WellnessForm";
import WellnessTable from "./components/WellnessTable";

export default function WellnessPage() {
  return (
    <ModulePageScaffold title="Wellness" purpose="Staff wellness, insurance and support records.">
      <WellnessForm />
      <div className="mt-3"><WellnessTable /></div>
    </ModulePageScaffold>
  );
}
