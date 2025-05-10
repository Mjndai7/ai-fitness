'use client'

import { usePage, Link } from '@inertiajs/react'
import AuthLayout from '~/layouts/auth'
import {
  MdRestaurant as FoodIcon,
  MdLocalFireDepartment as FireIcon,
  MdOutlineEgg as ProteinIcon,
  MdOutlineGrain as CarbsIcon,
  MdOutlineWaterDrop as FatsIcon,
  MdArrowBack as BackIcon,
  MdInfo as InfoIcon,
  MdCheckCircle as CheckIcon,
  MdWarning as WarningIcon,
} from 'react-icons/md'
import { Progress } from '~/components/ui/progress'
import { Button } from '~/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'

const Compare = () => {
  const {
    dietPlan,
    goal,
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
    selectedMealLog,
  } = usePage().props as any

  // Helper function to determine progress color
  const getProgressColor = (percent: number) => {
    if (percent > 100) return 'bg-red-500'
    if (percent > 90) return 'bg-green-500'
    if (percent > 70) return 'bg-yellow-500'
    return 'bg-gray-500'
  }

  return (
    <AuthLayout>
      <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6 bg-gray-50 min-h-screen">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4 border-b">
          <div>
            <div className="flex items-center gap-2">
              <Link
                href="/meal-logs"
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <BackIcon className="h-5 w-5" />
              </Link>
              <h1 className="text-2xl font-semibold flex items-center gap-2">
                <FoodIcon className="h-6 w-6 text-green-500" />
                Compare with Diet Plan
              </h1>
            </div>
            <p className="text-sm text-gray-500 mt-1">
              See how your meals compare to your nutrition goals
            </p>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline" className="rounded-full border-gray-200">
              <Link href="/meal-logs/nutrition-facts" className="no-underline">
                Nutrition Facts
              </Link>
            </Button>
            <Button asChild className="bg-gray-800 hover:bg-gray-900 text-white rounded-full">
              <Link href="/meal-logs/create" className="no-underline">
                <span className="mr-2">+</span>
                Add Meal
              </Link>
            </Button>
          </div>
        </div>

        {selectedMealLog && (
          <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 mb-4">
            <p className="text-sm text-yellow-800">
              <span className="font-medium">Note:</span> You're comparing based on your meal log "
              {selectedMealLog.foodName}" from {new Date(selectedMealLog.date).toLocaleDateString()}
              .
            </p>
          </div>
        )}

        {/* Progress Overview */}
        <Card className="border-gray-100">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Today's Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <FireIcon className="h-5 w-5 text-orange-500" />
                      <span className="font-medium">Calories</span>
                    </div>
                    <span className="text-sm text-gray-500">
                      {totalCalories} / {targetCalories} kcal
                    </span>
                  </div>
                  <Progress
                    value={progress.calories}
                    className={`h-2 ${getProgressColor(progress.calories)}`}
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <ProteinIcon className="h-5 w-5 text-red-500" />
                      <span className="font-medium">Protein</span>
                    </div>
                    <span className="text-sm text-gray-500">
                      {totalProteins} / {targetProteins}g
                    </span>
                  </div>
                  <Progress
                    value={progress.proteins}
                    className={`h-2 ${getProgressColor(progress.proteins)}`}
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <CarbsIcon className="h-5 w-5 text-yellow-500" />
                      <span className="font-medium">Carbs</span>
                    </div>
                    <span className="text-sm text-gray-500">
                      {totalCarbs} / {targetCarbs}g
                    </span>
                  </div>
                  <Progress
                    value={progress.carbs}
                    className={`h-2 ${getProgressColor(progress.carbs)}`}
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <FatsIcon className="h-5 w-5 text-blue-500" />
                      <span className="font-medium">Fats</span>
                    </div>
                    <span className="text-sm text-gray-500">
                      {totalFats} / {targetFats}g
                    </span>
                  </div>
                  <Progress
                    value={progress.fats}
                    className={`h-2 ${getProgressColor(progress.fats)}`}
                  />
                </div>
              </div>

              {/* Recommendations */}
              <div className="bg-white p-4 rounded-lg border border-gray-100">
                <div className="flex items-center gap-2 mb-3">
                  <InfoIcon className="h-5 w-5 text-gray-500" />
                  <h3 className="font-medium">Recommendations</h3>
                </div>
                <ul className="space-y-3">
                  {recommendations.map((recommendation, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      {recommendation.includes('exceeded') ? (
                        <WarningIcon className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                      ) : recommendation.includes('meet your goal') ? (
                        <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      ) : (
                        <InfoIcon className="h-5 w-5 text-gray-400 flex-shrink-0 mt-0.5" />
                      )}
                      <span>{recommendation}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Today's Meals */}
        <div>
          <h2 className="text-lg font-medium mb-4">Today's Meals</h2>

          {mealLogs.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-100 p-6 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 mb-4">
                <FoodIcon className="h-6 w-6 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No meals logged today</h3>
              <p className="text-gray-500 max-w-md mx-auto mb-4">
                Start tracking your nutrition by adding your meals for today.
              </p>
              <Button asChild className="bg-gray-800 hover:bg-gray-900 text-white rounded-full">
                <Link href="/meal-logs/create" className="no-underline">
                  <span className="mr-2">+</span>
                  Add Meal
                </Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {mealLogs.map((log) => (
                <div
                  key={log.id}
                  className="bg-white rounded-xl border border-gray-100 p-4 hover:shadow-sm transition-shadow"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium">{log.foodName}</h3>
                      <p className="text-sm text-gray-500">{log.mealType}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center text-sm text-gray-500 justify-end">
                        <FireIcon className="h-4 w-4 mr-1 text-orange-400" />
                        {log.calories} calories
                      </div>
                      <div className="flex gap-2 text-xs text-gray-500 mt-1">
                        <span>P: {log.protein}g</span>
                        <span>C: {log.carbs}g</span>
                        <span>F: {log.fats}g</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AuthLayout>
  )
}

export default Compare
