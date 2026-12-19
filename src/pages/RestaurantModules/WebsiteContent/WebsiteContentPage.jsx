import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import WebsiteContentForm from "./components/WebsiteContentForm";
import WebsiteContentTable from "./components/WebsiteContentTable";

export default function WebsiteContentPage() {
  return (
    <ModulePageScaffold title="Website Content" purpose="Homepage banners, website content and menu visibility.">
      <WebsiteContentForm />
      <div className="mt-3"><WebsiteContentTable /></div>
    </ModulePageScaffold>
  );
}
