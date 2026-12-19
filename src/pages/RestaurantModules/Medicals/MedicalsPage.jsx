import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import MedicalsForm from "./components/MedicalsForm";
import MedicalsTable from "./components/MedicalsTable";

export default function MedicalsPage() {
  return (
    <ModulePageScaffold title="Medicals" purpose="Staff medical and food-safety health-check records.">
      <MedicalsForm />
      <div className="mt-3"><MedicalsTable /></div>
    </ModulePageScaffold>
  );
}
