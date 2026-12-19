import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import IntegrationsForm from "./components/IntegrationsForm";
import IntegrationsTable from "./components/IntegrationsTable";

export default function IntegrationsPage() {
  return (
    <ModulePageScaffold title="Integrations" purpose="Website, payment, delivery and external system integrations.">
      <IntegrationsForm />
      <div className="mt-3"><IntegrationsTable /></div>
    </ModulePageScaffold>
  );
}
