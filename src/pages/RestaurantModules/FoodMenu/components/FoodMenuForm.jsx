import React, { useEffect, useState } from "react";
import { FOOD_MENU_CATEGORIES } from "../services/foodMenuService";
import Button from "../../../../components/common/Button/Button";

const emptyForm = {
  category: "",
  subCategory: { en: "", te: "" },
  name: { en: "", te: "" },
  imageFile: null,
};

export default function FoodMenuForm({
  initialValue,
  saving,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [preview, setPreview] = useState("");
  useEffect(() => {
    if (initialValue) {
      setForm({
        category: initialValue.category || "",
        subCategory: initialValue.subCategory || emptyForm.subCategory,
        name: initialValue.name || emptyForm.name,
        imageFile: null,
      });
      setPreview(initialValue.imageUrl || "");
    } else {
      setForm(emptyForm);
      setPreview("");
    }
    setErrors({});
  }, [initialValue]);
  useEffect(
    () => () => {
      if (preview.startsWith("blob:")) URL.revokeObjectURL(preview);
    },
    [preview]
  );
  const setPart = (section, key, value) =>
    setForm((current) => ({
      ...current,
      [section]: { ...current[section], [key]: value },
    }));
  const chooseImage = async (file) => {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setErrors((current) => ({
        ...current,
        image: "Choose a JPG, PNG or WEBP image.",
      }));
      return;
    }
    try {
      // Compression is performed by the Food Menu service so PNG transparency is preserved.
      setForm((current) => ({ ...current, imageFile: file }));
      setPreview(URL.createObjectURL(file));
      setErrors((current) => ({ ...current, image: "" }));
      if (file.size > 150 * 1024)
        setErrors((current) => ({
          ...current,
          image:
            "Large image will be compressed without changing its format when saved.",
        }));
    } catch (error) {
      setErrors((current) => ({ ...current, image: error.message }));
    }
  };
  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (!form.category) next.category = "Select a food category.";
    if (!form.name.en.trim()) next.name = "English item name is required.";
    if (!form.imageFile && !initialValue?.imageUrl)
      next.image = "Food image is required.";
    setErrors(next);
    if (Object.keys(next).length) return;
    onSubmit({
      category: form.category,
      subCategory: form.subCategory,
      name: form.name,
      imageFile: form.imageFile,
    });
  };
  return (
    <form onSubmit={submit} className="food-menu-form">
      <div className="row g-3">
        
        <div className="col-md-6">
          <label className="form-label">
            Food Category <span className="text-danger">*</span>
          </label>
          <select
            className={`form-select ${errors.category ? "is-invalid" : ""}`}
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option value="">Select category</option>
            {FOOD_MENU_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && (
            <div className="invalid-feedback">{errors.category}</div>
          )}
        </div>
        <div className="col-md-6">
          <label className="form-label">Sub Category (English)</label>
          <input
            className="form-control"
            value={form.subCategory.en}
            onChange={(e) => setPart("subCategory", "en", e.target.value)}
            placeholder="e.g. Biriyani"
          />
        </div>
       
        <div className="col-md-6">
          <label className="form-label">
            Item Name (English) <span className="text-danger">*</span>
          </label>
          <input
            className={`form-control ${errors.name ? "is-invalid" : ""}`}
            value={form.name.en}
            onChange={(e) => setPart("name", "en", e.target.value)}
            placeholder="e.g. Veg Sambar"
          />
          {errors.name && <div className="invalid-feedback">{errors.name}</div>}
        </div>
        <div className="col-md-6">
          <label className="form-label">Item Name (Telugu)</label>
          <input
            className="form-control"
            value={form.name.te}
            onChange={(e) => setPart("name", "te", e.target.value)}
            placeholder="తెలుగులో ఆహార పదార్థం"
          />
        </div>
        <div className="col-12">
          <label className="form-label">
            Food Image <span className="text-danger">*</span>
          </label>
          <input
            className={`form-control ${
              errors.image && !errors.image.startsWith("Large image")
                ? "is-invalid"
                : ""
            }`}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => chooseImage(e.target.files?.[0])}
          />
          <small className="text-muted d-block mt-1">
            Maximum upload size: 150 KB. PNG images retain their transparent
            background and PNG format.
          </small>
          {errors.image && (
            <div
              className={`small mt-1 ${
                errors.image.startsWith("Large image")
                  ? "text-info"
                  : "text-danger"
              }`}
            >
              {errors.image}
            </div>
          )}
          {preview && (
            <div className="food-menu-form__preview mt-2">
              <img src={preview} alt="Food preview" />
              <span>
                {form.imageFile
                  ? `${(form.imageFile.size / 1024).toFixed(
                      1
                    )} KB · ${form.imageFile.type.split("/")[1].toUpperCase()}`
                  : "Existing image"}
              </span>
            </div>
          )}
        </div>
      </div>
      <div className="d-flex justify-content-end gap-2 mt-4">
        <Button variant="outline" type="button" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          variant="warning"
          type="submit"
          disabled={saving}
          loading={saving}
        >
          {saving ? "Saving…" : "Save Item"}
        </Button>
      </div>
    </form>
  );
}
