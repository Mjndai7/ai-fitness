// ~/components/sections/MealScheduler.tsx
import { useState } from 'react'

export default function MealScheduler() {
  const [selectedMeal, setSelectedMeal] = useState('')

  const meals = ['Breakfast', 'Lunch', 'Dinner', 'Snack']

  return (
    <div>
      <p>Select a meal type and schedule it according to your diet plan.</p>
      <div className="mt-4">
        <select
          value={selectedMeal}
          onChange={(e) => setSelectedMeal(e.target.value)}
          className="border-2 rounded-lg p-2 w-full"
        >
          <option value="" disabled>
            Select a meal...
          </option>
          {meals.map((meal) => (
            <option key={meal} value={meal}>
              {meal}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-4">
        {/* Additional scheduling logic goes here */}
        <button className="bg-blue-500 text-white p-2 rounded-lg">Schedule Meal</button>
      </div>
    </div>
  )
}
