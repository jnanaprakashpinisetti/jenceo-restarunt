import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import SocialMediaForm from "./components/SocialMediaForm";
import SocialMediaTable from "./components/SocialMediaTable";

export default function SocialMediaPage() {
  return (
    <ModulePageScaffold title="Social Media" purpose="Social posts, campaign calendar and lead tracking.">
      <SocialMediaForm />
      <div className="mt-3"><SocialMediaTable /></div>
    </ModulePageScaffold>
  );
}
