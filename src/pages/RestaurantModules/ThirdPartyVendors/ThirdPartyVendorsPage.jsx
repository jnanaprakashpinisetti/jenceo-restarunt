import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import ThirdPartyVendorForm from "./components/ThirdPartyVendorForm";
import ThirdPartyVendorTable from "./components/ThirdPartyVendorTable";

export default function ThirdPartyVendorsPage() {
  return (
    <ModulePageScaffold title="3rd Party Vendors" purpose="Manage the restaurant's external vendor directory and supplier relationships.">
      <ThirdPartyVendorForm />
      <div className="mt-3"><ThirdPartyVendorTable /></div>
    </ModulePageScaffold>
  );
}
