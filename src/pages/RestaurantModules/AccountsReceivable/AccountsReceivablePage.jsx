import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import AccountsReceivableForm from "./components/AccountsReceivableForm";
import AccountsReceivableTable from "./components/AccountsReceivableTable";

export default function AccountsReceivablePage() {
  return (
    <ModulePageScaffold title="Amount Receivable" purpose="Track customer dues and credit collections.">
      <AccountsReceivableForm />
      <div className="mt-3"><AccountsReceivableTable /></div>
    </ModulePageScaffold>
  );
}
