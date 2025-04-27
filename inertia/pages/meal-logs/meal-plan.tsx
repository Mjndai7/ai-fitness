import React from 'react'
import { usePage } from '@inertiajs/react'
import { ProgressChart } from '~/components/ProgressChart'

const MealPlan = () => {
  const {
    mealPlan,
    mealLogs,
    totalCalories,
    totalProteins,
    totalCarbs,
    totalFats,
    targetCalories,
    progress,
    tips,
  } = usePage().props

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Today's Meal Plan</h1>

      <ProgressChart label="Calories" percent={progress.calories} />
      <ProgressChart label="Proteins" percent={progress.proteins} />
      <ProgressChart label="Carbs" percent={progress.carbs} />
      <ProgressChart label="Fats" percent={progress.fats} />

      <div className="mt-6">
        <h2 className="text-lg font-semibold mb-2">Tips</h2>
        <ul className="list-disc list-inside text-gray-700">
          {tips.map((tip: string, idx: number) => (
            <li key={idx}>{tip}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default MealPlan
