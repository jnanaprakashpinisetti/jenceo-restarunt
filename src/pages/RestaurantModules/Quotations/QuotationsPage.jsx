import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import QuotationsForm from "./components/QuotationsForm";
import QuotationsTable from "./components/QuotationsTable";

export default function QuotationsPage() {
  return (
    <ModulePageScaffold title="Quotations" purpose="Create, revise, send and track customer quotations.">
      <QuotationsForm />
      <div className="mt-3"><QuotationsTable /></div>
    </ModulePageScaffold>
  );
}
