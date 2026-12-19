import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import ReturnsCancellationsForm from "./components/ReturnsCancellationsForm";
import ReturnsCancellationsTable from "./components/ReturnsCancellationsTable";

export default function ReturnsCancellationsPage() {
  return (
    <ModulePageScaffold title="Returns & Cancellations" purpose="Manage order returns, cancellations and refunds.">
      <ReturnsCancellationsForm />
      <div className="mt-3"><ReturnsCancellationsTable /></div>
    </ModulePageScaffold>
  );
}
