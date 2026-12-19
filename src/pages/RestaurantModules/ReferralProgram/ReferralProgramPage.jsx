import React from "react";
import ModulePageScaffold from "../../_shared/ModulePageScaffold";
import ReferralProgramForm from "./components/ReferralProgramForm";
import ReferralProgramTable from "./components/ReferralProgramTable";

export default function ReferralProgramPage() {
  return (
    <ModulePageScaffold title="Referral Program" purpose="Referral links, rewards and conversion tracking.">
      <ReferralProgramForm />
      <div className="mt-3"><ReferralProgramTable /></div>
    </ModulePageScaffold>
  );
}
