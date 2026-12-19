import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import CustomerCommunicationsForm from "./components/CustomerCommunicationsForm";
import CustomerCommunicationsTable from "./components/CustomerCommunicationsTable";

export default function CustomerCommunicationsPage() {
  return (
    <ModulePageScaffold title="SMS / WhatsApp / Email" purpose="Customer communication campaigns and delivery history.">
      <CustomerCommunicationsForm />
      <div className="mt-3"><CustomerCommunicationsTable /></div>
    </ModulePageScaffold>
  );
}
