import {useState, useMemo} from 'react'
import dishes from './data/mockDishes' // <-- default import
import Filters from './components/Filters'
import DishList from './components/DishList'
import IngredientModal from './components/IngredientModal'
import './App.css'

function App() {
  
  const [selectedCategory, setSelectedCategory] = useState('STARTER')
  const [searchTerm, setSearchTerm] = useState('')
  const [vegOnly, setVegOnly] = useState(false)
  const [nonVegOnly, setNonVegOnly] = useState(false)
  const [selectedDishes, setSelectedDishes] = useState([])
  const [currentDish, setCurrentDish] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const categories = ['STARTER', 'MAIN COURSE', 'DESSERT', 'SIDES']

  const filteredDishes = useMemo(
    () =>
      dishes.filter(dish => {
        const matchesCategory = dish.mealType === selectedCategory
        const matchesSearch = dish.name
          .toLowerCase()
          .includes(searchTerm.toLowerCase())

        let matchesType = true
        if (vegOnly && nonVegOnly) matchesType = true
        else if (vegOnly) matchesType = dish.type === 'VEG'
        else if (nonVegOnly) matchesType = dish.type === 'NON-VEG'

        return matchesCategory && matchesSearch && matchesType
      }),
    [selectedCategory, searchTerm, vegOnly, nonVegOnly],
  )

  const getSelectedCountByCategory = category =>
    selectedDishes.filter(dishId => {
      const dish = dishes.find(d => d.id === dishId)
      return dish && dish.mealType === category
    }).length

  const totalSelectedCount = selectedDishes.length

  const handleCategoryChange = category => {
    setSelectedCategory(category)
    setSearchTerm('')
  }

  const handleSearchChange = term => setSearchTerm(term)

  const handleVegOnlyChange = checked => setVegOnly(checked)

  const handleNonVegOnlyChange = checked => setNonVegOnly(checked)

  const handleAddDish = dishId => {
    if (!selectedDishes.includes(dishId))
      setSelectedDishes([...selectedDishes, dishId])
  }

  const handleRemoveDish = dishId =>
    setSelectedDishes(selectedDishes.filter(id => id !== dishId))

  const handleViewIngredients = dish => {
    setCurrentDish(dish)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setCurrentDish(null)
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Party Menu App</h1>
        <p>Choose delicious dishes for your party!</p>
      </header>

      <Filters
        categories={categories}
        activeCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        vegOnly={vegOnly}
        onVegOnlyChange={handleVegOnlyChange}
        nonVegOnly={nonVegOnly}
        onNonVegOnlyChange={handleNonVegOnlyChange}
        getSelectedCountByCategory={getSelectedCountByCategory}
      />

      <DishList
        dishes={filteredDishes}
        onAddDish={handleAddDish}
        onRemoveDish={handleRemoveDish}
        selectedDishes={selectedDishes}
        onViewIngredients={handleViewIngredients}
      />

      <div className="selection-summary">
        <div className="total-count">
          <strong>Total Selected: {totalSelectedCount} dishes</strong>
        </div>
        <button
          type="button"
          className="continue-btn"
          disabled={totalSelectedCount === 0}
        >
          Continue ({totalSelectedCount})
        </button>
      </div>

      <IngredientModal
        dish={currentDish}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  )
}

export default App