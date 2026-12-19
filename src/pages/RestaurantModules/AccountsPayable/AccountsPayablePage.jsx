import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import AccountsPayableForm from "./components/AccountsPayableForm";
import AccountsPayableTable from "./components/AccountsPayableTable";

export default function AccountsPayablePage() {
  return (
    <ModulePageScaffold title="Amount Payable" purpose="Track amounts payable to suppliers and vendors.">
      <AccountsPayableForm />
      <div className="mt-3"><AccountsPayableTable /></div>
    </ModulePageScaffold>
  );
}
