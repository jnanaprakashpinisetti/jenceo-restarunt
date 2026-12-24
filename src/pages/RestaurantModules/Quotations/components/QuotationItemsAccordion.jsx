import React, { useEffect, useMemo, useState } from "react";
import foodImage from "../../../../assets/images/food_Image.png";
import { subscribeFoodMenu } from "../../FoodMenu/services/foodMenuService";

const itemIdentity = (item) => `${item.category}::${item.key}`;

export default function QuotationItemsAccordion({ selectedItems = [], onChange, readOnly = false }) {
  const [catalogue, setCatalogue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [openCategory, setOpenCategory] = useState("");
  useEffect(() => subscribeFoodMenu((items) => {
    setCatalogue(items);
    setOpenCategory((current) => current || items[0]?.category || "");
    setLoading(false);
  }, (error) => { setLoadError(error.message || "Unable to load food menu."); setLoading(false); }), []);

  const selectedIds = useMemo(() => new Set(selectedItems.map((item) => item.itemId)), [selectedItems]);
  const categories = useMemo(() => {
    const grouped = new Map();
    catalogue.forEach((item) => {
      if (!grouped.has(item.category)) grouped.set(item.category, new Map());
      const subName = item.subCategory?.en?.trim() || "Other Items";
      if (!grouped.get(item.category).has(subName)) grouped.get(item.category).set(subName, []);
      grouped.get(item.category).get(subName).push(item);
    });
    return [...grouped.entries()].map(([name, subcategories]) => ({ name, subcategories: [...subcategories.entries()] }));
  }, [catalogue]);

  const toggle = (category, subcategory, item) => {
    if (readOnly) return;
    const id = itemIdentity(item);
    const exists = selectedIds.has(id);
    onChange(exists ? selectedItems.filter((entry) => entry.itemId !== id) : [...selectedItems, {
      categoryId: category,
      categoryName: category,
      subcategoryId: subcategory || "other-items",
      subcategoryName: { en: subcategory || "Other Items", te: item.subCategory?.te || "" },
      itemId: id,
      itemKey: item.key,
      name: item.name,
      imageUrl: item.imageUrl || "",
      imagePath: item.imagePath || "",
      quantity: 1,
    }]);
  };

  if (loading) return <section className="quote-catalogue"><p className="text-muted mb-0">Loading live food menu…</p></section>;
  if (loadError) return <section className="quote-catalogue"><p className="text-danger mb-0">{loadError}</p></section>;
  if (!categories.length) return <section className="quote-catalogue"><h3 className="h6">Food Catalogue</h3><p className="text-muted mb-0 text-warning">No food menu items are available yet. Add items from Sales & Orders → Food Menu.</p></section>;

  return <section className="quote-catalogue">
    <div className="d-flex justify-content-between align-items-center mb-3"><div><h3 className="h6 mb-1">Food catalogue</h3><small className="text-muted">Live menu from Firebase. Select multiple dishes across categories.</small></div><span className="badge text-bg-warning">{selectedItems.length} selected</span></div>
    {categories.map((category) => {
      const expanded = openCategory === category.name;
      const categoryCount = selectedItems.filter((entry) => entry.categoryId === category.name).length;
      return <div className={`quote-accordion ${expanded ? "is-open" : ""}`} key={category.name}>
        <button type="button" className="quote-accordion__trigger" aria-expanded={expanded} aria-controls={`quote-panel-${category.name.replace(/[^a-z0-9]/gi, "-")}`} onClick={() => setOpenCategory(expanded ? "" : category.name)}>
          <span><strong>{category.name}</strong></span><span className="d-flex align-items-center gap-2">{categoryCount > 0 && <b className="quote-count">{categoryCount}</b>}<span aria-hidden="true">{expanded ? "−" : "+"}</span></span>
        </button>
        {expanded && <div className="quote-accordion__panel" id={`quote-panel-${category.name.replace(/[^a-z0-9]/gi, "-")}`}>
          {category.subcategories.map(([subcategory, items]) => <div className="quote-subcategory" key={subcategory}>
            <h4>{subcategory}</h4><div className="quote-food-card-grid">
              {items.map((item) => {
                const id = itemIdentity(item); const checked = selectedIds.has(id);
                return <label key={id} className={`quote-food-card ${checked ? "is-selected" : ""}`}>
                  <input type="checkbox" checked={checked} disabled={readOnly} onChange={() => toggle(category.name, subcategory, item)} />
                  <img src={item.imageUrl || foodImage} alt={item.name?.en || "Food item"} loading="lazy" />
                  <span className="quote-food-card__name">{item.name?.en || item.key}</span>
                  {item.name?.te && <span className="quote-food-card__telugu">{item.name.te}</span>}
                  <span className="quote-food-card__check" aria-hidden="true">{checked ? "✓" : "+"}</span>
                </label>;
              })}
            </div>
          </div>)}
        </div>}
      </div>;
    })}
  </section>;
}
