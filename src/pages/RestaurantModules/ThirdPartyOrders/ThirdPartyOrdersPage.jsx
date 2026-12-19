import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import ThirdPartyOrdersForm from "./components/ThirdPartyOrdersForm";
import ThirdPartyOrdersTable from "./components/ThirdPartyOrdersTable";

export default function ThirdPartyOrdersPage() {
  return (
    <ModulePageScaffold title="3rd Party" purpose="Manage Swiggy, Zomato and aggregator orders.">
      <ThirdPartyOrdersForm />
      <div className="mt-3"><ThirdPartyOrdersTable /></div>
    </ModulePageScaffold>
  );
}
