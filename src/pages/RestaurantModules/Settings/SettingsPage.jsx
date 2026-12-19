import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import SettingsForm from "./components/SettingsForm";
import SettingsTable from "./components/SettingsTable";

export default function SettingsPage() {
  return (
    <ModulePageScaffold title="Settings" purpose="Restaurant-wide preferences and configuration.">
      <SettingsForm />
      <div className="mt-3"><SettingsTable /></div>
    </ModulePageScaffold>
  );
}
