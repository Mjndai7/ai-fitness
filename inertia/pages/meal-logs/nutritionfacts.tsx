import React from 'react'
import { usePage } from '@inertiajs/react'

const NutritionFacts = () => {
  const {
    totalCalories,
    totalProteins,
    totalCarbs,
    totalFats,
    totalFiber,
    totalVitaminA,
    totalVitaminC,
    totalCalcium,
    totalIron,
  } = usePage().props

  const nutrition = {
    'Calories': totalCalories,
    'Proteins': totalProteins,
    'Carbs': totalCarbs,
    'Fats': totalFats,
    'Fiber': totalFiber,
    'Vitamin A': totalVitaminA,
    'Vitamin C': totalVitaminC,
    'Calcium': totalCalcium,
    'Iron': totalIron,
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Total Nutrition Facts</h1>
      <ul className="grid grid-cols-2 gap-4 text-sm">
        {Object.entries(nutrition).map(([key, value]) => (
          <li key={key} className="border rounded p-3">
            <strong>{key}:</strong> {value}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default NutritionFacts
