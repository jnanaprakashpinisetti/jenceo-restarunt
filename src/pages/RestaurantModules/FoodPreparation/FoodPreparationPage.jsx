import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import FoodPreparationForm from "./components/FoodPreparationForm";
import FoodPreparationTable from "./components/FoodPreparationTable";

export default function FoodPreparationPage() {
  return (
    <ModulePageScaffold title="Food Preparation" purpose="Preparation batches, ingredient usage and stock deduction workflow.">
      <FoodPreparationForm />
      <div className="mt-3"><FoodPreparationTable /></div>
    </ModulePageScaffold>
  );
}
