import React, { useMemo, useState } from "react";
import catalogue from "../data/quotationFoodItems.json";

export default function QuotationItemsAccordion({ selectedItems = [], onChange, readOnly = false }) {
  const [openCategory, setOpenCategory] = useState(catalogue.categories[0]?.id || "");
  const selectedIds = useMemo(() => new Set(selectedItems.map((item) => item.itemId)), [selectedItems]);
  const toggle = (category, subcategory, item) => {
    if (readOnly) return;
    const exists = selectedIds.has(item.id);
    onChange(exists
      ? selectedItems.filter((entry) => entry.itemId !== item.id)
      : [...selectedItems, { categoryId: category.id, categoryName: category.name, subcategoryId: subcategory.id, subcategoryName: subcategory.name, itemId: item.id, name: item.name, imageUrl: item.imageUrl || "", quantity: 1 }]);
  };
  return <section className="quote-catalogue">
    <div className="d-flex justify-content-between align-items-center mb-3"><div><h3 className="h6 mb-1">Food catalogue</h3><small className="text-muted">Select multiple dishes across categories.</small></div><span className="badge text-bg-warning">{selectedItems.length} selected</span></div>
    {catalogue.categories.map((category) => {
      const expanded = openCategory === category.id;
      const categoryCount = selectedItems.filter((entry) => entry.categoryId === category.id).length;
      return <div className={`quote-accordion ${expanded ? "is-open" : ""}`} key={category.id}>
        <button type="button" className="quote-accordion__trigger" aria-expanded={expanded} aria-controls={`quote-panel-${category.id}`} onClick={() => setOpenCategory(expanded ? "" : category.id)}>
          <span><strong>{category.name.en}</strong><small>{category.name.te}</small></span><span className="d-flex align-items-center gap-2">{categoryCount > 0 && <b className="quote-count">{categoryCount}</b>}<span aria-hidden="true">{expanded ? "−" : "+"}</span></span>
        </button>
        {expanded && <div className="quote-accordion__panel" id={`quote-panel-${category.id}`}>
          {category.subcategories.map((subcategory) => <div className="quote-subcategory" key={subcategory.id}><h4>{subcategory.name.en} <small>{subcategory.name.te}</small></h4><div className="quote-item-grid">
            {subcategory.items.map((item) => { const checked = selectedIds.has(item.id); return <label key={item.id} className={`quote-item-chip ${checked ? "is-selected" : ""}`}>
              <input type="checkbox" checked={checked} disabled={readOnly} onChange={() => toggle(category, subcategory, item)} />
              <span>{item.name.en}{item.name.te ? <small>{item.name.te}</small> : null}</span>
            </label>; })}
          </div></div>)}
        </div>}
      </div>;
    })}
  </section>;
}
