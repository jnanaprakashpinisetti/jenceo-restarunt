import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import VendorManagementForm from "./components/VendorManagementForm";
import VendorManagementTable from "./components/VendorManagementTable";

export default function VendorManagementPage() {
  return (
    <ModulePageScaffold title="Vendor / 3rd Party Management" purpose="External service providers and operational partners.">
      <VendorManagementForm />
      <div className="mt-3"><VendorManagementTable /></div>
    </ModulePageScaffold>
  );
}
