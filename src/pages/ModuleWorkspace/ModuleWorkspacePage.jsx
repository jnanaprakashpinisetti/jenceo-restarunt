import React from "react";
import { useLocation } from "react-router-dom";
import { PageContainer, PageHeader, Card, Alert } from "../../components/componentRegistry.js";
import { NAVIGATION_ITEMS } from "../../navigation/navigationConfig";
export default function ModuleWorkspacePage(){
 const {pathname}=useLocation(); const module=NAVIGATION_ITEMS.find(x=>x.path===pathname);
 const title=module?.label || "Workspace";
 return <PageContainer><PageHeader title={title} subtitle={`Restaurant operations · ${title}`} />
 <Alert variant="info">Module workspace scaffold. Firebase data operations, validation, approval flows and exports will be implemented module-by-module. No sample records are saved as live business data.</Alert>
 <Card title={`${title} workspace`}><div className="d-flex flex-wrap gap-2 mb-3"><span className="badge text-bg-primary">Ready for implementation</span><span className="badge text-bg-secondary">Role protected</span></div><p className="text-muted mb-0">This workspace is registered in the restaurant navigation and permission system. The next implementation step is to define its data fields, lifecycle, branch scope and reporting requirements.</p></Card></PageContainer>;
}
