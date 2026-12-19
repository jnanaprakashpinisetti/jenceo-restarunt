import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import MenuDisplayWebsiteForm from "./components/MenuDisplayWebsiteForm";
import MenuDisplayWebsiteTable from "./components/MenuDisplayWebsiteTable";

export default function MenuDisplayWebsitePage() {
  return (
    <ModulePageScaffold title="Menu Display (Website)" purpose="Control which menu items are visible on the public website.">
      <MenuDisplayWebsiteForm />
      <div className="mt-3"><MenuDisplayWebsiteTable /></div>
    </ModulePageScaffold>
  );
}
