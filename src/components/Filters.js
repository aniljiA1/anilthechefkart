function Filters({
  categories,
  activeCategory,
  onCategoryChange,
  searchTerm,
  onSearchChange,
  vegOnly,
  onVegOnlyChange,
  nonVegOnly,
  onNonVegOnlyChange,
  getSelectedCountByCategory,
}) {
  return (
    <div className="filters-container">
      {/* Category Tabs */}
      <div className="category-tabs">
        {categories.map(category => (
          <button
            type="button"
            key={category}
            className={`category-tab ${
              activeCategory === category ? 'active' : ''
            }`}
            onClick={() => onCategoryChange(category)}
          >
            {category}
            {getSelectedCountByCategory(category) > 0 && (
              <span className="selection-badge">
                {getSelectedCountByCategory(category)}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Search and Filter Controls */}
      <div className="filter-controls">
        <div className="search-container">
          <input
            type="text"
            placeholder={`Search ${activeCategory.toLowerCase()} dishes...`}
            value={searchTerm}
            onChange={e => onSearchChange(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="type-filters">
          <label className="filter-checkbox">
            <input
              type="checkbox"
              checked={vegOnly}
              onChange={e => onVegOnlyChange(e.target.checked)}
            />
            <span className="checkmark veg">🌱 Veg Only</span>
          </label>

          <label className="filter-checkbox">
            <input
              type="checkbox"
              checked={nonVegOnly}
              onChange={e => onNonVegOnlyChange(e.target.checked)}
            />
            <span className="checkmark non-veg">🍖 Non-Veg Only</span>
          </label>
        </div>
      </div>
    </div>
  )
}

export default Filters