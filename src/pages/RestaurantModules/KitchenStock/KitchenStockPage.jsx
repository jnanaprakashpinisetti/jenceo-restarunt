import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import KitchenStockForm from "./components/KitchenStockForm";
import KitchenStockTable from "./components/KitchenStockTable";

export default function KitchenStockPage() {
  return (
    <ModulePageScaffold title="Kitchen Stock" purpose="Kitchen-level ingredient and prepared-item stock.">
      <KitchenStockForm />
      <div className="mt-3"><KitchenStockTable /></div>
    </ModulePageScaffold>
  );
}
