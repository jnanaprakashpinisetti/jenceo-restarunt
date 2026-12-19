# Restaurant module page structure

Each module has a descriptive PascalCase folder and a named Page component.
Do not create generic `index.jsx` entry files.

```text
RestaurantModules/
  Orders/
    OrdersPage.jsx
    components/
      OrderForm.jsx
      OrderTable.jsx
  Customers/
    CustomersPage.jsx
    components/
      CustomersForm.jsx
      CustomersTable.jsx
```

Conventions:
- `<ModuleName>/<ModuleName>Page.jsx` is the route entry component.
- `components/` contains only components owned by that page.
- Component filenames describe their business purpose (`OrderForm.jsx`, `OrderTable.jsx`, `PurchaseEntryForm.jsx`).
- `navigation/navigationConfig.js` maps each route to its explicit `pageComponent` filename.
- Shared layout and reusable UI components remain under `pages/_shared` and `components`.
- Firebase configuration, database paths and Firebase security rules are not changed by this page-structure update.
