import {useEffect} from 'react'

const IngredientModal = ({dish, isOpen, onClose}) => {
  useEffect(() => {
    // Only run effect if modal is open
    if (!isOpen) return undefined // <-- even better: move all logic inside "if"

    const handleEscapeKey = e => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscapeKey)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscapeKey)
      document.body.style.overflow = 'auto'
    }
  }, [isOpen, onClose])

  // Render nothing if not open or no dish
  if (!isOpen || !dish) {
    return <></> // empty fragment instead of null
  }

  return (
    <div
      className="modal-overlay"
      onClick={e => {
        if (e.target.classList.contains('modal-overlay')) onClose()
      }}
      role="dialog"
      tabIndex={-1}
    >
      <div className="modal-content">
        <div className="modal-header">
          <h2>{dish.name}</h2>
          <button
            type="button"
            className="close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <div className="modal-body">
          <div className="dish-details">
            <img
              src={dish.image}
              alt={dish.name}
              className="modal-dish-image"
              onError={e => {
                e.target.src =
                  'https://placehold.co/300x200/CCCCCC/666666?text=No+Image'
              }}
            />
            <div className="dish-info">
              <p className="dish-description">{dish.description}</p>
              <div className="dish-meta">
                <span className={`type-badge ${dish.type.toLowerCase()}`}>
                  {dish.type === 'VEG' ? '🌱' : '🍖'} {dish.type}
                </span>
                <span className="category-badge">
                  {dish.mealType || 'Unknown'}
                </span>
              </div>
            </div>
          </div>

          <div className="ingredients-section">
            <h3>Ingredients</h3>
            <div className="ingredients-list">
              {dish.ingredients && dish.ingredients.length > 0 ? (
                dish.ingredients.map(ingredient => (
                  <div key={ingredient.name} className="ingredient-item">
                    <span className="ingredient-name">{ingredient.name}</span>
                    <span className="ingredient-quantity">
                      {ingredient.quantity}
                    </span>
                  </div>
                ))
              ) : (
                <p className="no-ingredients">
                  No ingredient information available.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="close-modal-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default IngredientModal