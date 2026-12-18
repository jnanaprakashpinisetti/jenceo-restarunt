import React from "react";
import { PageContainer, PageHeader, Card } from "../../components/componentRegistry.js";
import { useAuth } from "../../hooks/useAuth";
import { ROLES, ROLE_LABELS } from "../../authorization/roles";
export default function DashboardPage(){
 const {user}=useAuth(); const isStaff=[ROLES.EMPLOYEE,ROLES.VOLUNTEER,ROLES.GUEST].includes(user?.role);
 const stats=[["Orders today","128","bi-bag-check"],["Net sales","₹84,650","bi-currency-rupee"],["Average order value","₹661","bi-graph-up"],["Low-stock alerts","7","bi-exclamation-triangle"]];
 const tasks=[["New orders awaiting confirmation","12","warning"],["Preparing in kitchen","18","info"],["Out for delivery","9","primary"],["Completed today","89","success"]];
 return <PageContainer><PageHeader title="Restaurant Dashboard" subtitle={`Welcome, ${user?.displayName||"Administrator"}. ${isStaff?`Signed in as ${ROLE_LABELS[user?.role]||"team member"}.`:"Your multi-branch business snapshot."}`}/>
 <div className="row g-3 mb-3">{stats.map(([label,value,icon])=><div className="col-12 col-sm-6 col-xl-3" key={label}><Card><div className="d-flex justify-content-between align-items-center"><span className="text-muted">{label}</span><i className={`bi ${icon} fs-4 text-primary`}/></div><div className="fs-3 fw-bold mt-2">{value}</div><small className="text-muted">Illustrative dashboard value</small></Card></div>)}</div>
 <div className="row g-3"><div className="col-12 col-xl-7"><Card title="Order pipeline"><div className="list-group list-group-flush">{tasks.map(([label,value,tone])=><div className="list-group-item bg-transparent text-light d-flex justify-content-between" key={label}><span>{label}</span><span className={`badge text-bg-${tone}`}>{value}</span></div>)}</div></Card></div><div className="col-12 col-xl-5"><Card title="Business modules"><p className="text-muted">Manage the complete restaurant lifecycle from one workspace:</p><ul className="mb-0"><li>Orders, quotations, invoices and customers</li><li>Menu catalogue, kitchen, delivery and tables</li><li>Inventory, suppliers, purchase orders and wastage</li><li>Expenses, investments, cash, tax and reports</li><li>Employees, payroll, branches and marketing</li></ul></Card></div></div>
 <p className="text-muted small mt-3">Dashboard KPIs shown here are demonstration placeholders and are not connected to live Firebase records.</p></PageContainer>;
}
