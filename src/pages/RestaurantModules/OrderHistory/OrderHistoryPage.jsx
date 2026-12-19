import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import OrderHistoryForm from "./components/OrderHistoryForm";
import OrderHistoryTable from "./components/OrderHistoryTable";

export default function OrderHistoryPage() {
  return (
    <ModulePageScaffold title="Order History" purpose="Search and review completed, returned and cancelled orders.">
      <OrderHistoryForm />
      <div className="mt-3"><OrderHistoryTable /></div>
    </ModulePageScaffold>
  );
}
