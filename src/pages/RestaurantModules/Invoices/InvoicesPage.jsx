import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import InvoicesForm from "./components/InvoicesForm";
import InvoicesTable from "./components/InvoicesTable";

export default function InvoicesPage() {
  return (
    <ModulePageScaffold title="Invoices" purpose="Generate, manage and download customer invoices.">
      <InvoicesForm />
      <div className="mt-3"><InvoicesTable /></div>
    </ModulePageScaffold>
  );
}
