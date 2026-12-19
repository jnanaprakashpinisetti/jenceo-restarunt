import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import CustomerForm from "./components/CustomerForm";
import CustomerTable from "./components/CustomerTable";

export default function CustomersPage() {
  return (
    <ModulePageScaffold title="Customers" purpose="Manage customer profiles, contact details and restaurant relationships.">
      <CustomerForm />
      <div className="mt-3"><CustomerTable /></div>
    </ModulePageScaffold>
  );
}
