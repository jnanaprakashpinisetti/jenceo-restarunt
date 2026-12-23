// Single source of truth for sidebar navigation and route registration.
export const NAVIGATION = [
  {
    "id": "overview",
    "label": "Overview",
    "icon": "bi-grid-1x2",
    "children": [
      {
        "id": "dashboard",
        "label": "Dashboard",
        "path": "/dashboard",
        "icon": "bi-speedometer2",
        "purpose": "KPI snapshot for sales, orders, stock alerts and cash position.",
        "pageKey": "dashboard",
        "pageComponent": "DashboardPage.jsx",
        "pageFolder": "Dashboard"
      },
      {
        "id": "business-analytics",
        "label": "Business Analytics",
        "path": "/overview/business-analytics",
        "icon": "bi-graph-up-arrow",
        "purpose": "Trend charts, best-selling items, margins and footfall analysis.",
        "pageKey": "business-analytics",
        "pageComponent": "BusinessAnalyticsPage.jsx",
        "pageFolder": "BusinessAnalytics"
      },
      {
        "id": "reports-hub",
        "label": "Reports",
        "path": "/overview/reports",
        "icon": "bi-file-earmark-bar-graph",
        "purpose": "Central hub for operational and financial reports.",
        "pageKey": "reports-hub",
        "pageComponent": "ReportsHubPage.jsx",
        "pageFolder": "ReportsHub"
      },
      {
        "id": "notifications-alerts",
        "label": "Notifications / Alerts",
        "path": "/overview/notifications",
        "icon": "bi-bell",
        "purpose": "Low stock, pending payments, expiry and attendance alerts.",
        "pageKey": "notifications-alerts",
        "pageComponent": "NotificationsAlertsPage.jsx",
        "pageFolder": "NotificationsAlerts"
      }
    ]
  },
  {
    "id": "sales-orders",
    "label": "Sales & Orders",
    "icon": "bi-bag-check",
    "children": [
      {
        "id": "food-menu",
        "label": "Food Menu",
        "path": "/sales/food-menu",
        "icon": "bi-journal-richtext",
        "purpose": "Maintain the live food catalogue used by quotations and menu displays.",
        "pageKey": "food-menu",
        "pageComponent": "FoodMenuPage.jsx",
        "pageFolder": "FoodMenu"
      },
      {
        "id": "biriyani-orders",
        "label": "Biriyani",
        "path": "/sales/orders/biriyani",
        "icon": "bi-egg-fried",
        "purpose": "Track biriyani orders, batch quantities and fulfilment.",
        "pageKey": "biriyani-orders",
        "pageComponent": "BiriyaniOrdersPage.jsx",
        "pageFolder": "BiriyaniOrders"
      },
      {
        "id": "catering-orders",
        "label": "Catering",
        "path": "/sales/orders/catering",
        "icon": "bi-calendar-event",
        "purpose": "Manage event and function catering orders.",
        "pageKey": "catering-orders",
        "pageComponent": "CateringOrdersPage.jsx",
        "pageFolder": "CateringOrders"
      },
      {
        "id": "third-party-orders",
        "label": "3rd Party",
        "path": "/sales/orders/third-party",
        "icon": "bi-phone",
        "purpose": "Manage Swiggy, Zomato and aggregator orders.",
        "pageKey": "third-party-orders",
        "pageComponent": "ThirdPartyOrdersPage.jsx",
        "pageFolder": "ThirdPartyOrders"
      },
      {
        "id": "order-history",
        "label": "Order History",
        "path": "/sales/order-history",
        "icon": "bi-clock-history",
        "purpose": "Search and review completed, returned and cancelled orders.",
        "pageKey": "order-history",
        "pageComponent": "OrderHistoryPage.jsx",
        "pageFolder": "OrderHistory"
      },
      {
        "id": "quotations",
        "label": "Quotations",
        "path": "/sales/quotations",
        "icon": "bi-file-earmark-text",
        "purpose": "Create, revise, send and track customer quotations.",
        "pageKey": "quotations",
        "pageComponent": "QuotationsPage.jsx",
        "pageFolder": "Quotations"
      },
      {
        "id": "old-quotations",
        "label": "Old Quot",
        "path": "/sales/old-quotations",
        "icon": "bi-archive",
        "purpose": "Review deleted, archived and withdrawn quotations with archive reasons.",
        "pageKey": "old-quotations",
        "pageComponent": "OldQuotationsPage.jsx",
        "pageFolder": "OldQuotations"
      },
      {
        "id": "invoices",
        "label": "Invoices",
        "path": "/sales/invoices",
        "icon": "bi-receipt-cutoff",
        "purpose": "Generate, manage and download customer invoices.",
        "pageKey": "invoices",
        "pageComponent": "InvoicesPage.jsx",
        "pageFolder": "Invoices"
      },
      {
        "id": "returns-cancellations",
        "label": "Returns & Cancellations",
        "path": "/sales/returns-cancellations",
        "icon": "bi-arrow-counterclockwise",
        "purpose": "Manage order returns, cancellations and refunds.",
        "pageKey": "returns-cancellations",
        "pageComponent": "ReturnsCancellationsPage.jsx",
        "pageFolder": "ReturnsCancellations"
      }
    ]
  },
  {
    "id": "finance",
    "label": "Finance",
    "icon": "bi-cash-stack",
    "children": [
      {
        "id": "investments",
        "label": "Investments",
        "path": "/finance/investments",
        "icon": "bi-graph-up-arrow",
        "purpose": "Track capital invested, contributions and ROI.",
        "pageKey": "investments",
        "pageComponent": "InvestmentsPage.jsx",
        "pageFolder": "Investments"
      },
      {
        "id": "petty-cash",
        "label": "Petty Cash",
        "path": "/finance/petty-cash",
        "icon": "bi-wallet2",
        "purpose": "Manage daily petty cash entries and balances.",
        "pageKey": "petty-cash",
        "pageComponent": "PettyCashPage.jsx",
        "pageFolder": "PettyCash"
      },
      {
        "id": "daily-cash-register",
        "label": "Daily Cash Register",
        "path": "/finance/daily-cash-register",
        "icon": "bi-cash-coin",
        "purpose": "Manage daily cash book, collections and closing reconciliation.",
        "pageKey": "daily-cash-register",
        "pageComponent": "DailyCashRegisterPage.jsx",
        "pageFolder": "DailyCashRegister"
      },
      {
        "id": "expenses",
        "label": "Expenses",
        "path": "/finance/expenses",
        "icon": "bi-receipt",
        "purpose": "Track operational expenses and approvals.",
        "pageKey": "expenses",
        "pageComponent": "ExpensesPage.jsx",
        "pageFolder": "Expenses"
      },
      {
        "id": "purchases",
        "label": "Purchases",
        "path": "/finance/purchases",
        "icon": "bi-cart-plus",
        "purpose": "Record purchases linked to suppliers and inventory.",
        "pageKey": "purchases",
        "pageComponent": "PurchasesPage.jsx",
        "pageFolder": "Purchases"
      },
      {
        "id": "accounts-payable",
        "label": "Amount Payable",
        "path": "/finance/accounts-payable",
        "icon": "bi-arrow-up-right-circle",
        "purpose": "Track amounts payable to suppliers and vendors.",
        "pageKey": "accounts-payable",
        "pageComponent": "AccountsPayablePage.jsx",
        "pageFolder": "AccountsPayable"
      },
      {
        "id": "accounts-receivable",
        "label": "Amount Receivable",
        "path": "/finance/accounts-receivable",
        "icon": "bi-arrow-down-left-circle",
        "purpose": "Track customer dues and credit collections.",
        "pageKey": "accounts-receivable",
        "pageComponent": "AccountsReceivablePage.jsx",
        "pageFolder": "AccountsReceivable"
      },
      {
        "id": "profit-loss",
        "label": "Profit and Loss",
        "path": "/finance/profit-loss",
        "icon": "bi-bar-chart-line",
        "purpose": "Review revenue, costs and profitability.",
        "pageKey": "profit-loss",
        "pageComponent": "ProfitLossPage.jsx",
        "pageFolder": "ProfitLoss"
      },
      {
        "id": "balance-sheet",
        "label": "Balance Sheet",
        "path": "/finance/balance-sheet",
        "icon": "bi-journal-check",
        "purpose": "Review assets, liabilities and equity.",
        "pageKey": "balance-sheet",
        "pageComponent": "BalanceSheetPage.jsx",
        "pageFolder": "BalanceSheet"
      },
      {
        "id": "budgets",
        "label": "Budgets",
        "path": "/finance/budgets",
        "icon": "bi-calendar2-range",
        "purpose": "Plan monthly and annual budgets.",
        "pageKey": "budgets",
        "pageComponent": "BudgetsPage.jsx",
        "pageFolder": "Budgets"
      }
    ]
  },
  {
    "id": "inventory",
    "label": "Inventory & Stock",
    "icon": "bi-boxes",
    "children": [
      {
        "id": "stock-overview",
        "label": "Stock Overview",
        "path": "/inventory/stock-overview",
        "icon": "bi-box-seam",
        "purpose": "Review real-time stock quantities and valuation.",
        "pageKey": "stock-overview",
        "pageComponent": "StockOverviewPage.jsx",
        "pageFolder": "StockOverview"
      },
      {
        "id": "purchase-entry",
        "label": "Purchase Entry",
        "path": "/inventory/purchase-entry",
        "icon": "bi-cart-plus",
        "purpose": "Record goods received from suppliers.",
        "pageKey": "purchase-entry",
        "pageComponent": "PurchaseEntryPage.jsx",
        "pageFolder": "PurchaseEntry"
      },
      {
        "id": "suppliers",
        "label": "Suppliers",
        "path": "/inventory/suppliers",
        "icon": "bi-truck",
        "purpose": "Manage all ingredient, grocery and packaging suppliers.",
        "pageKey": "suppliers",
        "pageComponent": "SuppliersPage.jsx",
        "pageFolder": "Suppliers"
      },
      {
        "id": "reusable-items",
        "label": "Re-Usable",
        "path": "/inventory/reusable-items",
        "icon": "bi-arrow-repeat",
        "purpose": "Track reusable crates, containers and utensils.",
        "pageKey": "reusable-items",
        "pageComponent": "ReusableItemsPage.jsx",
        "pageFolder": "ReusableItems"
      },
      {
        "id": "waste-info",
        "label": "Waste Info",
        "path": "/inventory/waste-info",
        "icon": "bi-trash3",
        "purpose": "Track spoilage, wastage quantities and costs.",
        "pageKey": "waste-info",
        "pageComponent": "WasteInfoPage.jsx",
        "pageFolder": "WasteInfo"
      },
      {
        "id": "low-stock-alerts",
        "label": "Low Stock Alert",
        "path": "/inventory/low-stock-alerts",
        "icon": "bi-exclamation-triangle",
        "purpose": "Monitor minimum stock thresholds and reorder alerts.",
        "pageKey": "low-stock-alerts",
        "pageComponent": "LowStockAlertsPage.jsx",
        "pageFolder": "LowStockAlerts"
      }
    ]
  },
  {
    "id": "kitchen",
    "label": "Kitchen",
    "icon": "bi-fire",
    "children": [
      {
        "id": "food-preparation",
        "label": "Food Preparation",
        "path": "/kitchen/food-preparation",
        "icon": "bi-egg-fried",
        "purpose": "Preparation batches, ingredient usage and stock deduction workflow.",
        "pageKey": "food-preparation",
        "pageComponent": "FoodPreparationPage.jsx",
        "pageFolder": "FoodPreparation"
      },
      {
        "id": "recipe-menu-management",
        "label": "Recipe / Menu Management",
        "path": "/kitchen/recipe-menu-management",
        "icon": "bi-journal-text",
        "purpose": "Dish recipes and ingredient mapping.",
        "pageKey": "recipe-menu-management",
        "pageComponent": "RecipeMenuManagementPage.jsx",
        "pageFolder": "RecipeMenuManagement"
      },
      {
        "id": "glossary-update",
        "label": "Glossary Update",
        "path": "/kitchen/glossary-update",
        "icon": "bi-card-text",
        "purpose": "Dish names, descriptions, labels and pricing details.",
        "pageKey": "glossary-update",
        "pageComponent": "GlossaryUpdatePage.jsx",
        "pageFolder": "GlossaryUpdate"
      },
      {
        "id": "menu-display-website",
        "label": "Menu Display (Website)",
        "path": "/kitchen/menu-display-website",
        "icon": "bi-window",
        "purpose": "Control which menu items are visible on the public website.",
        "pageKey": "menu-display-website",
        "pageComponent": "MenuDisplayWebsitePage.jsx",
        "pageFolder": "MenuDisplayWebsite"
      },
      {
        "id": "kitchen-stock",
        "label": "Kitchen Stock",
        "path": "/kitchen/kitchen-stock",
        "icon": "bi-boxes",
        "purpose": "Kitchen-level ingredient and prepared-item stock.",
        "pageKey": "kitchen-stock",
        "pageComponent": "KitchenStockPage.jsx",
        "pageFolder": "KitchenStock"
      },
      {
        "id": "wastage-entry",
        "label": "Wastage Entry",
        "path": "/kitchen/wastage-entry",
        "icon": "bi-trash",
        "purpose": "Record kitchen wastage and reasons.",
        "pageKey": "wastage-entry",
        "pageComponent": "WastageEntryPage.jsx",
        "pageFolder": "WastageEntry"
      },
      {
        "id": "cooking-schedule",
        "label": "Cooking Schedule",
        "path": "/kitchen/cooking-schedule",
        "icon": "bi-calendar2-week",
        "purpose": "Batch cooking, prep schedules and kitchen capacity.",
        "pageKey": "cooking-schedule",
        "pageComponent": "CookingSchedulePage.jsx",
        "pageFolder": "CookingSchedule"
      }
    ]
  },
  {
    "id": "people-hr",
    "label": "People & HR",
    "icon": "bi-people",
    "children": [
      {
        "id": "employees",
        "label": "Employees",
        "path": "/people/employees",
        "icon": "bi-person-badge",
        "purpose": "Full-time employee master and employment records.",
        "pageKey": "employees",
        "pageComponent": "EmployeesPage.jsx",
        "pageFolder": "Employees"
      },
      {
        "id": "external-employees",
        "label": "External Employees",
        "path": "/people/external-employees",
        "icon": "bi-person-lines-fill",
        "purpose": "Contract, temporary and daily-wage staff.",
        "pageKey": "external-employees",
        "pageComponent": "ExternalEmployeesPage.jsx",
        "pageFolder": "ExternalEmployees"
      },
      {
        "id": "attendance",
        "label": "Attendance",
        "path": "/people/attendance",
        "icon": "bi-calendar-check",
        "purpose": "Daily attendance, check-in and check-out.",
        "pageKey": "attendance",
        "pageComponent": "AttendancePage.jsx",
        "pageFolder": "Attendance"
      },
      {
        "id": "shifts-roster",
        "label": "Shifts & Roster",
        "path": "/people/shifts-roster",
        "icon": "bi-calendar3",
        "purpose": "Shift planning, duty roster and coverage.",
        "pageKey": "shifts-roster",
        "pageComponent": "ShiftsRosterPage.jsx",
        "pageFolder": "ShiftsRoster"
      },
      {
        "id": "salaries",
        "label": "Salaries",
        "path": "/people/salaries",
        "icon": "bi-currency-rupee",
        "purpose": "Payroll calculations, salary processing and payslips.",
        "pageKey": "salaries",
        "pageComponent": "SalariesPage.jsx",
        "pageFolder": "Salaries"
      },
      {
        "id": "advances",
        "label": "Advances",
        "path": "/people/advances",
        "icon": "bi-cash",
        "purpose": "Salary advances, recovery schedules and balances.",
        "pageKey": "advances",
        "pageComponent": "AdvancesPage.jsx",
        "pageFolder": "Advances"
      },
      {
        "id": "medicals",
        "label": "Medicals",
        "path": "/people/medicals",
        "icon": "bi-heart-pulse",
        "purpose": "Staff medical and food-safety health-check records.",
        "pageKey": "medicals",
        "pageComponent": "MedicalsPage.jsx",
        "pageFolder": "Medicals"
      },
      {
        "id": "wellness",
        "label": "Wellness",
        "path": "/people/wellness",
        "icon": "bi-heart",
        "purpose": "Staff wellness, insurance and support records.",
        "pageKey": "wellness",
        "pageComponent": "WellnessPage.jsx",
        "pageFolder": "Wellness"
      },
      {
        "id": "leave-management",
        "label": "Leave Management",
        "path": "/people/leave-management",
        "icon": "bi-calendar2-minus",
        "purpose": "Leave requests, approvals and balances.",
        "pageKey": "leave-management",
        "pageComponent": "LeaveManagementPage.jsx",
        "pageFolder": "LeaveManagement"
      },
      {
        "id": "staff-maintenance",
        "label": "Maintenance",
        "path": "/people/maintenance",
        "icon": "bi-house-gear",
        "purpose": "Staff quarters and facilities maintenance records.",
        "pageKey": "staff-maintenance",
        "pageComponent": "StaffMaintenancePage.jsx",
        "pageFolder": "StaffMaintenance"
      },
      {
        "id": "people-assets",
        "label": "Assets",
        "path": "/people/assets",
        "icon": "bi-person-workspace",
        "purpose": "Company assets assigned to employees.",
        "pageKey": "people-assets",
        "pageComponent": "PeopleAssetsPage.jsx",
        "pageFolder": "PeopleAssets"
      }
    ]
  },
  {
    "id": "operations",
    "label": "Operations",
    "icon": "bi-gear-wide-connected",
    "children": [
      {
        "id": "maintenance-requests",
        "label": "Maintenance Requests",
        "path": "/operations/maintenance-requests",
        "icon": "bi-tools",
        "purpose": "Repairs, plumbing, electrical and service requests.",
        "pageKey": "maintenance-requests",
        "pageComponent": "MaintenanceRequestsPage.jsx",
        "pageFolder": "MaintenanceRequests"
      },
      {
        "id": "assets-management",
        "label": "Assets Management",
        "path": "/operations/assets-management",
        "icon": "bi-pc-display",
        "purpose": "Equipment, furniture and kitchen asset register.",
        "pageKey": "assets-management",
        "pageComponent": "AssetsManagementPage.jsx",
        "pageFolder": "AssetsManagement"
      },
      {
        "id": "vendor-management",
        "label": "Vendor / 3rd Party Management",
        "path": "/operations/vendor-management",
        "icon": "bi-building",
        "purpose": "External service providers and operational partners.",
        "pageKey": "vendor-management",
        "pageComponent": "VendorManagementPage.jsx",
        "pageFolder": "VendorManagement"
      },
      {
        "id": "procurement",
        "label": "Procurement",
        "path": "/operations/procurement",
        "icon": "bi-clipboard2-check",
        "purpose": "Purchase requisitions, approvals and receiving workflow.",
        "pageKey": "procurement",
        "pageComponent": "ProcurementPage.jsx",
        "pageFolder": "Procurement"
      },
      {
        "id": "logistics",
        "label": "Logistics",
        "path": "/operations/logistics",
        "icon": "bi-truck",
        "purpose": "Delivery, transport and dispatch tracking.",
        "pageKey": "logistics",
        "pageComponent": "LogisticsPage.jsx",
        "pageFolder": "Logistics"
      }
    ]
  },
  {
    "id": "vendor-directory",
    "label": "3rd Party Vendors",
    "path": "/vendors/directory",
    "icon": "bi-shop",
    "purpose": "Manage the restaurant's external vendor directory and supplier relationships.",
    "pageKey": "vendor-directory",
    "pageComponent": "ThirdPartyVendorsPage.jsx",
    "pageFolder": "ThirdPartyVendors"
  },
  {
    "id": "customer-master",
    "label": "Customers",
    "path": "/customers",
    "icon": "bi-people",
    "purpose": "Manage customer profiles, contact details and restaurant relationships.",
    "pageKey": "customer-master",
    "pageComponent": "CustomersPage.jsx",
    "pageFolder": "Customers"
  },
  {
    "id": "marketing",
    "label": "Marketing",
    "icon": "bi-megaphone",
    "children": [
      {
        "id": "offline-marketing",
        "label": "Offline Marketing",
        "path": "/marketing/offline",
        "icon": "bi-megaphone",
        "purpose": "Offline promotions, offers and local campaigns.",
        "pageKey": "offline-marketing",
        "pageComponent": "OfflineMarketingPage.jsx",
        "pageFolder": "OfflineMarketing"
      },
      {
        "id": "social-media",
        "label": "Social Media",
        "path": "/marketing/social-media",
        "icon": "bi-instagram",
        "purpose": "Social posts, campaign calendar and lead tracking.",
        "pageKey": "social-media",
        "pageComponent": "SocialMediaPage.jsx",
        "pageFolder": "SocialMedia"
      },
      {
        "id": "customer-communications",
        "label": "SMS / WhatsApp / Email",
        "path": "/marketing/communications",
        "icon": "bi-chat-dots",
        "purpose": "Customer communication campaigns and delivery history.",
        "pageKey": "customer-communications",
        "pageComponent": "CustomerCommunicationsPage.jsx",
        "pageFolder": "CustomerCommunications"
      },
      {
        "id": "website-content",
        "label": "Website Content",
        "path": "/marketing/website-content",
        "icon": "bi-window",
        "purpose": "Homepage banners, website content and menu visibility.",
        "pageKey": "website-content",
        "pageComponent": "WebsiteContentPage.jsx",
        "pageFolder": "WebsiteContent"
      },
      {
        "id": "referral-program",
        "label": "Referral Program",
        "path": "/marketing/referrals",
        "icon": "bi-people",
        "purpose": "Referral links, rewards and conversion tracking.",
        "pageKey": "referral-program",
        "pageComponent": "ReferralProgramPage.jsx",
        "pageFolder": "ReferralProgram"
      }
    ]
  },
  {
    "id": "admin",
    "label": "Admin",
    "icon": "bi-shield-lock",
    "children": [
      {
        "id": "users-roles",
        "label": "Users & Roles",
        "path": "/admin/users-roles",
        "icon": "bi-person-gear",
        "purpose": "Admin users, managers, cashiers, kitchen and employee accounts.",
        "pageKey": "users-roles",
        "pageComponent": "UsersRolesPage.jsx",
        "pageFolder": "UsersRoles"
      },
      {
        "id": "permissions",
        "label": "Permissions",
        "path": "/admin/permissions",
        "icon": "bi-shield-check",
        "purpose": "Module-level and action-level access control.",
        "pageKey": "permissions",
        "pageComponent": "PermissionsPage.jsx",
        "pageFolder": "Permissions"
      },
      {
        "id": "branches",
        "label": "Branches",
        "path": "/admin/branches",
        "icon": "bi-shop",
        "purpose": "Restaurant branch profiles and operating details.",
        "pageKey": "branches",
        "pageComponent": "BranchesPage.jsx",
        "pageFolder": "Branches"
      },
      {
        "id": "settings",
        "label": "Settings",
        "path": "/admin/settings",
        "icon": "bi-sliders",
        "purpose": "Restaurant-wide preferences and configuration.",
        "pageKey": "settings",
        "pageComponent": "SettingsPage.jsx",
        "pageFolder": "Settings"
      },
      {
        "id": "audit-logs",
        "label": "Audit Logs",
        "path": "/admin/audit-logs",
        "icon": "bi-journal-check",
        "purpose": "Who changed what, when and from which account.",
        "pageKey": "audit-logs",
        "pageComponent": "AuditLogsPage.jsx",
        "pageFolder": "AuditLogs"
      },
      {
        "id": "integrations",
        "label": "Integrations",
        "path": "/admin/integrations",
        "icon": "bi-plug",
        "purpose": "Website, payment, delivery and external system integrations.",
        "pageKey": "integrations",
        "pageComponent": "IntegrationsPage.jsx",
        "pageFolder": "Integrations"
      }
    ]
  },
  {
    "id": "reports",
    "label": "Reports",
    "icon": "bi-file-earmark-bar-graph",
    "children": [
      {
        "id": "sales-report",
        "label": "Sales Report",
        "path": "/reports/sales",
        "icon": "bi-graph-up",
        "purpose": "Daily, weekly and monthly sales.",
        "pageKey": "sales-report",
        "pageComponent": "SalesReportPage.jsx",
        "pageFolder": "SalesReport"
      },
      {
        "id": "item-sales-report",
        "label": "Item-wise Sales",
        "path": "/reports/item-sales",
        "icon": "bi-egg-fried",
        "purpose": "Best-selling and least-selling items.",
        "pageKey": "item-sales-report",
        "pageComponent": "ItemSalesReportPage.jsx",
        "pageFolder": "ItemSalesReport"
      },
      {
        "id": "category-sales-report",
        "label": "Category-wise Sales",
        "path": "/reports/category-sales",
        "icon": "bi-grid",
        "purpose": "Sales split by Biriyani, catering and 3rd-party channels.",
        "pageKey": "category-sales-report",
        "pageComponent": "CategorySalesReportPage.jsx",
        "pageFolder": "CategorySalesReport"
      },
      {
        "id": "profit-loss-report",
        "label": "Profit & Loss Report",
        "path": "/reports/profit-loss",
        "icon": "bi-bar-chart",
        "purpose": "Revenue, cost and expense performance.",
        "pageKey": "profit-loss-report",
        "pageComponent": "ProfitLossReportPage.jsx",
        "pageFolder": "ProfitLossReport"
      },
      {
        "id": "stock-report",
        "label": "Stock Report",
        "path": "/reports/stock",
        "icon": "bi-boxes",
        "purpose": "Current stock levels and inventory valuation.",
        "pageKey": "stock-report",
        "pageComponent": "StockReportPage.jsx",
        "pageFolder": "StockReport"
      },
      {
        "id": "purchase-report",
        "label": "Purchase Report",
        "path": "/reports/purchases",
        "icon": "bi-cart",
        "purpose": "Supplier-wise purchase analysis.",
        "pageKey": "purchase-report",
        "pageComponent": "PurchaseReportPage.jsx",
        "pageFolder": "PurchaseReport"
      },
      {
        "id": "wastage-report",
        "label": "Wastage Report",
        "path": "/reports/wastage",
        "icon": "bi-trash3",
        "purpose": "Wastage cost, quantity and reason analysis.",
        "pageKey": "wastage-report",
        "pageComponent": "WastageReportPage.jsx",
        "pageFolder": "WastageReport"
      },
      {
        "id": "expense-report",
        "label": "Expense Report",
        "path": "/reports/expenses",
        "icon": "bi-receipt",
        "purpose": "Category-wise operational expenses.",
        "pageKey": "expense-report",
        "pageComponent": "ExpenseReportPage.jsx",
        "pageFolder": "ExpenseReport"
      },
      {
        "id": "cash-register-report",
        "label": "Cash Register Report",
        "path": "/reports/cash-register",
        "icon": "bi-cash-coin",
        "purpose": "Daily cash in, cash out and closing balances.",
        "pageKey": "cash-register-report",
        "pageComponent": "CashRegisterReportPage.jsx",
        "pageFolder": "CashRegisterReport"
      },
      {
        "id": "petty-cash-report",
        "label": "Petty Cash Report",
        "path": "/reports/petty-cash",
        "icon": "bi-wallet2",
        "purpose": "Petty cash ledger and balance history.",
        "pageKey": "petty-cash-report",
        "pageComponent": "PettyCashReportPage.jsx",
        "pageFolder": "PettyCashReport"
      },
      {
        "id": "attendance-report",
        "label": "Attendance Report",
        "path": "/reports/attendance",
        "icon": "bi-calendar-check",
        "purpose": "Staff attendance and absence summary.",
        "pageKey": "attendance-report",
        "pageComponent": "AttendanceReportPage.jsx",
        "pageFolder": "AttendanceReport"
      },
      {
        "id": "salary-report",
        "label": "Salary Report",
        "path": "/reports/salary",
        "icon": "bi-currency-rupee",
        "purpose": "Payroll and salary summary.",
        "pageKey": "salary-report",
        "pageComponent": "SalaryReportPage.jsx",
        "pageFolder": "SalaryReport"
      },
      {
        "id": "customer-report",
        "label": "Customer Report",
        "path": "/reports/customers",
        "icon": "bi-people",
        "purpose": "New, repeat and active customer analysis.",
        "pageKey": "customer-report",
        "pageComponent": "CustomerReportPage.jsx",
        "pageFolder": "CustomerReport"
      },
      {
        "id": "supplier-report",
        "label": "Supplier Report",
        "path": "/reports/suppliers",
        "icon": "bi-truck",
        "purpose": "Vendor performance and outstanding dues.",
        "pageKey": "supplier-report",
        "pageComponent": "SupplierReportPage.jsx",
        "pageFolder": "SupplierReport"
      },
      {
        "id": "gst-tax-report",
        "label": "GST / Tax Report",
        "path": "/reports/gst-tax",
        "icon": "bi-percent",
        "purpose": "Taxable sales, GST summaries and filing data.",
        "pageKey": "gst-tax-report",
        "pageComponent": "GstTaxReportPage.jsx",
        "pageFolder": "GstTaxReport"
      },
      {
        "id": "catering-report",
        "label": "Catering Report",
        "path": "/reports/catering",
        "icon": "bi-calendar-event",
        "purpose": "Event-wise catering revenue and order status.",
        "pageKey": "catering-report",
        "pageComponent": "CateringReportPage.jsx",
        "pageFolder": "CateringReport"
      },
      {
        "id": "third-party-report",
        "label": "3rd Party Report",
        "path": "/reports/third-party",
        "icon": "bi-phone",
        "purpose": "Aggregator-wise sales, commission and settlements.",
        "pageKey": "third-party-report",
        "pageComponent": "ThirdPartyReportPage.jsx",
        "pageFolder": "ThirdPartyReport"
      },
      {
        "id": "waste-spoilage-report",
        "label": "Waste & Spoilage Report",
        "path": "/reports/waste-spoilage",
        "icon": "bi-recycle",
        "purpose": "Food spoilage and waste trend analysis.",
        "pageKey": "waste-spoilage-report",
        "pageComponent": "WasteSpoilageReportPage.jsx",
        "pageFolder": "WasteSpoilageReport"
      }
    ]
  }
];

export function flattenNavigation(nodes = NAVIGATION) {
  return nodes.flatMap((node) => [
    ...(node.path ? [node] : []),
    ...flattenNavigation(node.children || [])
  ]);
}

export const NAVIGATION_ITEMS = flattenNavigation(NAVIGATION);
