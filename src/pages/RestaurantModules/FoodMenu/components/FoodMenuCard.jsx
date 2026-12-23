import React from "react";
export default function FoodMenuCard({ item, onView }) {
  return <button type="button" className="food-menu-card" onClick={() => onView(item)}>
    <div className="food-menu-card__image">{item.imageUrl ? <img src={item.imageUrl} alt={item.name?.en || "Food item"} loading="lazy" /> : <span className="bi bi-image" />}</div>
    <div className="food-menu-card__body"><strong>{item.name?.en || item.key}</strong>{item.name?.te && <span className="food-menu-card__telugu">{item.name.te}</span>}</div>
  </button>;
}
