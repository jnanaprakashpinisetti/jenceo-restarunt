import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import OfflineMarketingForm from "./components/OfflineMarketingForm";
import OfflineMarketingTable from "./components/OfflineMarketingTable";

export default function OfflineMarketingPage() {
  return (
    <ModulePageScaffold title="Offline Marketing" purpose="Offline promotions, offers and local campaigns.">
      <OfflineMarketingForm />
      <div className="mt-3"><OfflineMarketingTable /></div>
    </ModulePageScaffold>
  );
}
