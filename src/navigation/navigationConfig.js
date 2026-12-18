import {
    ROLES
} from "../authorization/roles";
const ALL = Object.values(ROLES);
const ADMINS = [ROLES.SUPER_ADMIN, ROLES.ADMIN];
const LEADS = [ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.MANAGER];
const STAFF = [...LEADS, ROLES.EMPLOYEE];
const item = (id, label, path, icon, roles = LEADS) => ({
    id,
    label,
    path,
    icon,
    roles
});
export const NAVIGATION = [{
        id: "overview",
        label: "Overview",
        icon: "bi-grid-1x2",
        roles: ALL,
        children: [item("dashboard", "Dashboard", "/dashboard", "bi-grid-1x2", ALL)]
    },
    {
        id: "sales",
        label: "Sales & Orders",
        icon: "bi-bag-check",
        roles: STAFF,
        // children: [item("orders", "All Orders", "/orders", "bi-receipt", STAFF), item("live-orders", "Live Order Board", "/orders/live", "bi-lightning", STAFF), item("order-history", "Order History", "/orders/history", "bi-clock-history", STAFF), item("quotations", "Quotations", "/sales/quotations", "bi-file-earmark-text"), item("invoices", "Invoices", "/sales/invoices", "bi-receipt-cutoff"), item("customers", "Customers", "/sales/customers", "bi-people", STAFF), item("online-orders", "Website Orders", "/sales/online", "bi-globe", STAFF)]
        children: [item("orders", "Orders", "/orders", "bi-receipt", STAFF),  item("order-history", "Order History", "/orders/history", "bi-clock-history", STAFF), item("quotations", "Quotations", "/sales/quotations", "bi-file-earmark-text"), item("invoices", "Invoices", "/sales/invoices", "bi-receipt-cutoff"), item("customers", "Customers", "/sales/customers", "bi-people", STAFF)]
    },
    // {
    //     id: "catalogue",
    //     label: "Menu & Products",
    //     icon: "bi-menu-button-wide",
    //     roles: LEADS,
    //     children: [item("products", "Products / Menu Items", "/catalogue/products", "bi-egg-fried"), item("categories", "Categories", "/catalogue/categories", "bi-grid"), item("modifiers", "Add-ons & Variants", "/catalogue/modifiers", "bi-sliders"), item("pricing", "Pricing & Offers", "/catalogue/pricing", "bi-tags"), item("availability", "Item Availability", "/catalogue/availability", "bi-toggle-on")]
    // },
    // {
    //     id: "kitchen",
    //     label: "Kitchen & Delivery",
    //     icon: "bi-truck",
    //     roles: STAFF,
    //     children: [item("kitchen", "Kitchen Display (KDS)", "/operations/kitchen", "bi-fire", STAFF), item("delivery", "Delivery Management", "/operations/delivery", "bi-bicycle", STAFF), item("dispatch", "Dispatch & Pickup", "/operations/dispatch", "bi-box-seam", STAFF), item("tables", "Tables & Reservations", "/operations/tables", "bi-layout-three-columns", STAFF)]
    // },
    // {
    //     id: "inventory",
    //     label: "Inventory & Procurement",
    //     icon: "bi-boxes",
    //     roles: LEADS,
    //     children: [item("inventory", "Inventory Overview", "/inventory", "bi-boxes"), item("stock-movements", "Stock Movements", "/inventory/movements", "bi-arrow-left-right"), item("suppliers", "Suppliers", "/inventory/suppliers", "bi-truck"), item("purchase-orders", "Purchase Orders", "/inventory/purchase-orders", "bi-cart-plus"), item("recipes", "Recipes & BOM", "/inventory/recipes", "bi-journal-text"), item("wastage", "Wastage & Adjustments", "/inventory/wastage", "bi-trash3")]
    // },
    {
        id: "finance",
        label: "Finance",
        icon: "bi-cash-stack",
        roles: LEADS,
        children: [item("expenses", "Expenses", "/finance/expenses", "bi-wallet2"), item("investments", "Investments", "/finance/investments", "bi-graph-up-arrow"), item("cashbook", "Cash & Bank", "/finance/cashbook", "bi-bank"), item("payments", "Payments & Refunds", "/finance/payments", "bi-credit-card"), item("taxes", "Tax & GST", "/finance/taxes", "bi-percent"), item("financial-reports", "Financial Reports", "/finance/reports", "bi-bar-chart-line")]
    },
    {
        id: "people",
        label: "People & HR",
        icon: "bi-person-badge",
        roles: STAFF,
        children: [item("employees", "Employees", "/people/employees", "bi-people", STAFF), item("attendance", "Attendance & Shifts", "/people/attendance", "bi-calendar-check", STAFF), item("payroll", "Payroll & Salary", "/people/payroll", "bi-currency-rupee"), item("leave", "Leave Management", "/people/leave", "bi-calendar2-minus", STAFF), item("roles", "Roles & Permissions", "/admin/roles", "bi-shield-lock", ADMINS)]
    },
    // {
    //     id: "branches",
    //     label: "Branches",
    //     icon: "bi-shop",
    //     roles: LEADS,
    //     children: [item("branches", "Branch Management", "/branches", "bi-shop"), item("branch-performance", "Branch Performance", "/branches/performance", "bi-activity")]
    // },
    // {
    //     id: "marketing",
    //     label: "Marketing & CRM",
    //     icon: "bi-megaphone",
    //     roles: LEADS,
    //     children: [item("campaigns", "Campaigns", "/marketing/campaigns", "bi-megaphone"), item("loyalty", "Loyalty & Coupons", "/marketing/loyalty", "bi-gift"), item("feedback", "Reviews & Feedback", "/marketing/feedback", "bi-star"), item("customer-segments", "Customer Segments", "/marketing/segments", "bi-people")]
    // },
    // {
    //     id: "reports",
    //     label: "Reports & Analytics",
    //     icon: "bi-pie-chart",
    //     roles: LEADS,
    //     children: [item("reports", "Business Reports", "/reports", "bi-bar-chart"), item("audit", "Activity & Audit Log", "/admin/audit", "bi-shield-check", ADMINS)]
    // },
    {
        id: "website",
        label: "Website & Settings",
        icon: "bi-globe2",
        roles: ADMINS,
        // children: [item("website", "Website Content", "/website", "bi-window", ADMINS), item("integrations", "Integrations", "/settings/integrations", "bi-plug", ADMINS), item("settings", "Restaurant Settings", "/settings", "bi-gear", ADMINS), item("users", "Admin Users", "/admin/users", "bi-person-gear", ADMINS)]
        children: [item("website", "Website Content", "/website", "bi-window", ADMINS),  item("users", "Admin Users", "/admin/users", "bi-person-gear", ADMINS)]
    }
];
export const NAVIGATION_ITEMS = NAVIGATION.flatMap(group => group.children);
