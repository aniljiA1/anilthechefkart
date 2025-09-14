import DishCard from './DishCard'
import dishesData from '../data/mockDishes' // default import

const DishList = ({
  dishes = dishesData,
  onAddDish,
  onRemoveDish,
  selectedDishes = [],
  onViewIngredients,
}) => {
  if (dishes.length === 0) {
    return (
      <div className="no-dishes">
        <p>No dishes found matching your criteria...</p>
        <p>Try adjusting your search or filters...</p>
      </div>
    )
  }

  return (
    <div className="dish-list">
      {dishes.map(dish => (
        <DishCard
          key={dish.id}
          dish={dish}
          isSelected={selectedDishes.includes(dish.id)}
          onAddDish={onAddDish}
          onRemoveDish={onRemoveDish}
          onViewIngredients={onViewIngredients}
        />
      ))}
    </div>
  )
}

export default DishList