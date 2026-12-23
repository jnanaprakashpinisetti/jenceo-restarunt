import React, { useEffect, useMemo, useState } from "react";
import {
  PageContainer,
  PageHeader,
  Modal,
  Accordion,
  Tabs,
  Button,
} from "../../../components/componentRegistry";
import FoodMenuForm from "./components/FoodMenuForm";
import FoodMenuCard from "./components/FoodMenuCard";
import {
  FOOD_MENU_CATEGORIES,
  saveFoodMenuItem,
  subscribeFoodMenu,
} from "./services/foodMenuService";
import "./FoodMenuPage.scss";

export default function FoodMenuPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modal, setModal] = useState("");
  const [active, setActive] = useState(null);
  const [saving, setSaving] = useState(false);
  const [category, setCategory] = useState("Veg");
  const [search, setSearch] = useState("");
  useEffect(
    () =>
      subscribeFoodMenu(
        (next) => {
          setItems(next);
          setLoading(false);
        },
        (reason) => {
          setError(reason.message || "Unable to load food menu.");
          setLoading(false);
        }
      ),
    []
  );
  const filtered = useMemo(
    () =>
      items.filter(
        (item) =>
          (category === "All" || item.category === category) &&
          `${item.name?.en || ""} ${item.name?.te || ""} ${
            item.subCategory?.en || ""
          }`
            .toLowerCase()
            .includes(search.toLowerCase())
      ),
    [items, category, search]
  );
  const grouped = useMemo(
    () =>
      FOOD_MENU_CATEGORIES.map((name) => {
        const categoryItems = filtered.filter((item) => item.category === name);
        const subCategories = [
          ...new Set(
            categoryItems.map(
              (item) => item.subCategory?.en?.trim() || "Other Items"
            )
          ),
        ];
        return {
          key: name,
          title: (
            <span>
              {name}{" "}
              <small className="food-menu-count">{categoryItems.length}</small>
            </span>
          ),
          content: (
            <div className="food-menu-category-content">
              {subCategories.map((subName) => {
                const subItems = categoryItems.filter(
                  (item) =>
                    (item.subCategory?.en?.trim() || "Other Items") === subName
                );
                const teName = subItems.find((item) => item.subCategory?.te)
                  ?.subCategory?.te;
                return (
                  <section
                    className="food-menu-subcategory"
                    key={`${name}-${subName}`}
                  >
                    <h3>
                      {subName}
                      {teName && (
                        <span className="food-menu-subcategory__telugu">
                          {teName}
                        </span>
                      )}
                    </h3>
                    <div className="food-menu-grid">
                      {subItems.map((item) => (
                        <FoodMenuCard
                          key={`${item.category}/${item.key}`}
                          item={item}
                          onView={(selected) => {
                            setActive(selected);
                            setModal("details");
                          }}
                        />
                      ))}
                    </div>
                  </section>
                );
              })}
              {!categoryItems.length && (
                <p className="text-muted mb-0">No items in this category.</p>
              )}
            </div>
          ),
        };
      }),
    [filtered]
  );
  const save = async (payload) => {
    setSaving(true);
    setError("");
    try {
      const saved = await saveFoodMenuItem({
        ...payload,
        existingItem: active,
      });
      setActive(saved);
      setModal("details");
    } catch (reason) {
      setError(reason.message || "Unable to save food menu item.");
    } finally {
      setSaving(false);
    }
  };
  const tabs = FOOD_MENU_CATEGORIES.map((name) => ({
    key: name,
    label: `${name}: ${items.filter((item) => item.category === name).length}`,
  }));
  return (
    <PageContainer>
      <div className="food-menu-page">
        <PageHeader
          title="Food Menu"
          subtitle="Manage the live food catalogue used in quotations and menu displays."
          actions={
            <Button
              variant="warning"
              onClick={() => {
                setActive(null);
                setModal("form");
              }}
            >
              ＋ Add Menu
            </Button>
          }
        />
        {error && (
          <div className="food-menu-error" role="alert">
            {error}
            <button
              type="button"
              aria-label="Dismiss"
              onClick={() => setError("")}
            >
              ×
            </button>
          </div>
        )}

        <div className="food-menu-toolbar">
          <input
            className="form-control"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search food item or subcategory…"
          />
          <span>{filtered.length} menu items</span>
        </div>
        <Tabs
          tabs={tabs.map((tab) => ({ ...tab, content: null }))}
          activeKey={category}
          onChange={setCategory}
          className="food-menu-tabs"
        />
        {loading ? (
          <div className="text-center py-5">Loading food menu…</div>
        ) : (
          <Accordion
            key={category}
            allowMultiple
            items={grouped.filter((group) => group.key === category)}
            defaultOpen={[category]}
          />
        )}
        {!loading && !filtered.length && (
          <p className="text-muted mt-3">No food items found.</p>
        )}
      </div>
      <Modal
        open={modal === "form"}
        onClose={() => setModal("")}
        title={active ? "Update Food Menu Item" : "Add Food Menu Item"}
        size="lg"
      >
        <FoodMenuForm
          initialValue={active}
          saving={saving}
          onSubmit={save}
          onCancel={() => setModal("")}
        />
      </Modal>
      <Modal
        open={modal === "details"}
        onClose={() => setModal("")}
        title="Food Menu Item Saved"
        size="md"
        confirmBeforeClose={false}
      >
        {active && (
          <div className="food-menu-detail">
            <img src={active.imageUrl} alt={active.name?.en || "Food item"} />
            <div>
              <span className="badge text-bg-success">Saved successfully</span>
              <h3>{active.name?.en}</h3>
              {active.name?.te && <p>{active.name.te}</p>}
              <dl>
                <dt>Category</dt>
                <dd>{active.category}</dd>
                <dt>Sub Category</dt>
                <dd>
                  {active.subCategory?.en || "—"} {active.subCategory?.te || ""}
                </dd>
                <dt>Database key</dt>
                <dd>{active.key}</dd>
                <dt>Image size</dt>
                <dd>
                  {active.imageSize
                    ? `${(active.imageSize / 1024).toFixed(1)} KB`
                    : "Compressed before upload"}
                </dd>
              </dl>
            </div>
          </div>
        )}
        <div className="d-flex justify-content-end mt-3">
          <Button variant="warning" onClick={() => setModal("")}>
            Done
          </Button>
        </div>
      </Modal>
    </PageContainer>
  );
}
