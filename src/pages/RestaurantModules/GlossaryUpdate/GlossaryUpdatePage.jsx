import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import GlossaryUpdateForm from "./components/GlossaryUpdateForm";
import GlossaryUpdateTable from "./components/GlossaryUpdateTable";

export default function GlossaryUpdatePage() {
  return (
    <ModulePageScaffold title="Glossary Update" purpose="Dish names, descriptions, labels and pricing details.">
      <GlossaryUpdateForm />
      <div className="mt-3"><GlossaryUpdateTable /></div>
    </ModulePageScaffold>
  );
}
