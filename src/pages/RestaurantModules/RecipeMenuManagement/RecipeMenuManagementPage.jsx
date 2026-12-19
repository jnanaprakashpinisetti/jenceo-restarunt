import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import RecipeMenuManagementForm from "./components/RecipeMenuManagementForm";
import RecipeMenuManagementTable from "./components/RecipeMenuManagementTable";

export default function RecipeMenuManagementPage() {
  return (
    <ModulePageScaffold title="Recipe / Menu Management" purpose="Dish recipes and ingredient mapping.">
      <RecipeMenuManagementForm />
      <div className="mt-3"><RecipeMenuManagementTable /></div>
    </ModulePageScaffold>
  );
}
