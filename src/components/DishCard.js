function DishCard({
  dish,
  isSelected,
  onAddDish,
  onRemoveDish,
  onViewIngredients,
}) {
  const handleToggleSelection = () => {
    if (isSelected) {
      onRemoveDish(dish.id)
    } else {
      onAddDish(dish.id)
    }
  }

  return (
    <div className={`dish-card ${isSelected ? 'selected' : ''}`}>
      <div className="dish-image-container">
        <img
          src={dish.image}
          alt={dish.name}
          className="dish-image"
          onError={e => {
            e.target.src =
              'https://placehold.co/300x200/CCCCCC/666666?text=No+Image'
          }}
        />
        <div className={`dish-type-badge ${dish.type.toLowerCase()}`}>
          {dish.type === 'VEG' ? '🌱' : '🍖'} {dish.type}
        </div>
      </div>

      <div className="dish-content">
        <h3 className="dish-name">{dish.name}</h3>
        <p className="dish-description">{dish.description}</p>
        <p className="dish-category">{dish.category.name}</p>

        <div className="dish-actions">
          <button
            type="button"
            className="ingredients-btn"
            onClick={() => onViewIngredients(dish)}
          >
            📋 Ingredients
          </button>

          <button
            type="button"
            className={`selection-btn ${isSelected ? 'remove' : 'add'}`}
            onClick={handleToggleSelection}
          >
            {isSelected ? '- Remove' : '+ Add'}
          </button>
        </div>
      </div>

      {isSelected && (
        <div className="selected-indicator">
          <span>✓</span>
        </div>
      )}
    </div>
  )
}

export default DishCard