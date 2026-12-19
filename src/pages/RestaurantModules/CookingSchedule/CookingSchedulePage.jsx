import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import CookingScheduleForm from "./components/CookingScheduleForm";
import CookingScheduleTable from "./components/CookingScheduleTable";

export default function CookingSchedulePage() {
  return (
    <ModulePageScaffold title="Cooking Schedule" purpose="Batch cooking, prep schedules and kitchen capacity.">
      <CookingScheduleForm />
      <div className="mt-3"><CookingScheduleTable /></div>
    </ModulePageScaffold>
  );
}
