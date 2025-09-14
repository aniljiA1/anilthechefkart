import React from "react";

function Tabs({ categories, selected, onSelect }) {
  return (
    <div className="tabs">
      {categories.map((cat) => (
        <div
          key={cat}
          className={`tab ${selected === cat ? "active" : ""}`}
          onClick={() => onSelect(cat)}
        >
          {cat}
        </div>
      ))}
    </div>
  );
}

export default Tabs;
