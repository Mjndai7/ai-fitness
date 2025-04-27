import React from 'react'
import { usePage } from '@inertiajs/react'
import { PageProps } from '@inertiajs/inertia'
import { MealLog } from '~/types/meal-logs'

import { Layout } from 'lucide-react'
import ProgressBar from '~/components/ProgressBar'
import ChartCard from '~/components/ChartCard'

interface ComparePageProps {
  mealLogs: MealLog[]
  totalCalories: number
  totalProteins: number
  totalCarbs: number
  totalFats: number
  targetCalories: number
  targetProteins: number
  targetCarbs: number
  targetFats: number
  progress: {
    calories: number
    proteins: number
    carbs: number
    fats: number
  }
  recommendations: string[]
}

const Compare = () => {
  const {
    mealLogs,
    totalCalories,
    totalProteins,
    totalCarbs,
    totalFats,
    targetCalories,
    targetProteins,
    targetCarbs,
    targetFats,
    progress,
    recommendations,
  } = usePage<PageProps<ComparePageProps>>().props

  return (
    <Layout title="Compare to Diet Plan">
      <div className="p-6 max-w-4xl mx-auto space-y-6">
        <h1 className="text-3xl font-semibold">Meal Log Comparison</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ChartCard label="Calories" actual={totalCalories} target={targetCalories} />
          <ChartCard label="Proteins (g)" actual={totalProteins} target={targetProteins} />
          <ChartCard label="Carbs (g)" actual={totalCarbs} target={targetCarbs} />
          <ChartCard label="Fats (g)" actual={totalFats} target={targetFats} />
        </div>

        <div className="space-y-2 mt-6">
          <h2 className="text-xl font-bold">Progress</h2>
          <ProgressBar label="Calories" percent={progress.calories} />
          <ProgressBar label="Proteins" percent={progress.proteins} />
          <ProgressBar label="Carbs" percent={progress.carbs} />
          <ProgressBar label="Fats" percent={progress.fats} />
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-bold mb-2">Recommendations</h2>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            {recommendations.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </div>
      </div>
    </Layout>
  )
}

export default Compare
