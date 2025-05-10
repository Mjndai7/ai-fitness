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
} from 'react-icons/md'
import { Progress } from '~/components/ui/progress'
import { Button } from '~/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'
import { Key, ReactElement, JSXElementConstructor, ReactNode, ReactPortal } from 'react'

const MealPlan = () => {
  const {
    mealPlan,
    mealLogs,
    totalCalories,
    totalProtein,
    totalCarbs,
    totalFats,
    selectedMealLog,
  } = usePage().props as any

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
                Today's Meal Plan
              </h1>
            </div>
            <p className="text-sm text-gray-500 mt-1">
              Track your daily nutrition against your plan
            </p>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline" className="rounded-full border-gray-200">
              <Link href="/meal-logs/compare" className="no-underline">
                Compare with Goals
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
              <span className="font-medium">Note:</span> You're viewing the meal plan based on your
              meal log "{selectedMealLog.foodName}" from{' '}
              {new Date(selectedMealLog.date).toLocaleDateString()}.
            </p>
          </div>
        )}

        {/* Diet Plan Overview */}
        <Card className="border-gray-100">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">Diet Plan: {mealPlan.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-500 mb-4">
              {mealPlan.description || 'Your personalized meal plan based on your goals.'}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-lg border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <FireIcon className="h-5 w-5 text-orange-500" />
                  <span className="text-sm font-medium">Calories</span>
                </div>
                <div className="flex justify-between items-end">
                  <span className="text-2xl font-semibold">{totalCalories}</span>
                  <span className="text-sm text-gray-500">/ {mealPlan.calories} kcal</span>
                </div>
                <Progress value={(totalCalories / mealPlan.calories) * 100} className="h-2 mt-2" />
              </div>

              <div className="bg-white p-4 rounded-lg border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <ProteinIcon className="h-5 w-5 text-red-500" />
                  <span className="text-sm font-medium">Protein</span>
                </div>
                <div className="flex justify-between items-end">
                  <span className="text-2xl font-semibold">{totalProtein}g</span>
                  <span className="text-sm text-gray-500">/ {mealPlan.proteins}g</span>
                </div>
                <Progress value={(totalProtein / mealPlan.proteins) * 100} className="h-2 mt-2" />
              </div>

              <div className="bg-white p-4 rounded-lg border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <CarbsIcon className="h-5 w-5 text-yellow-500" />
                  <span className="text-sm font-medium">Carbs</span>
                </div>
                <div className="flex justify-between items-end">
                  <span className="text-2xl font-semibold">{totalCarbs}g</span>
                  <span className="text-sm text-gray-500">/ {mealPlan.carbs}g</span>
                </div>
                <Progress value={(totalCarbs / mealPlan.carbs) * 100} className="h-2 mt-2" />
              </div>

              <div className="bg-white p-4 rounded-lg border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <FatsIcon className="h-5 w-5 text-blue-500" />
                  <span className="text-sm font-medium">Fats</span>
                </div>
                <div className="flex justify-between items-end">
                  <span className="text-2xl font-semibold">{totalFats}g</span>
                  <span className="text-sm text-gray-500">/ {mealPlan.fats}g</span>
                </div>
                <Progress value={(totalFats / mealPlan.fats) * 100} className="h-2 mt-2" />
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
              {mealLogs.map(
                (log: {
                  id: Key | null | undefined
                  foodName:
                    | string
                    | number
                    | boolean
                    | ReactElement<any, string | JSXElementConstructor<any>>
                    | Iterable<ReactNode>
                    | ReactPortal
                    | null
                    | undefined
                  mealType:
                    | string
                    | number
                    | boolean
                    | ReactElement<any, string | JSXElementConstructor<any>>
                    | Iterable<ReactNode>
                    | ReactPortal
                    | null
                    | undefined
                  calories:
                    | string
                    | number
                    | boolean
                    | ReactElement<any, string | JSXElementConstructor<any>>
                    | Iterable<ReactNode>
                    | ReactPortal
                    | null
                    | undefined
                  protein:
                    | string
                    | number
                    | boolean
                    | ReactElement<any, string | JSXElementConstructor<any>>
                    | Iterable<ReactNode>
                    | ReactPortal
                    | null
                    | undefined
                  carbs:
                    | string
                    | number
                    | boolean
                    | ReactElement<any, string | JSXElementConstructor<any>>
                    | Iterable<ReactNode>
                    | ReactPortal
                    | null
                    | undefined
                  fats:
                    | string
                    | number
                    | boolean
                    | ReactElement<any, string | JSXElementConstructor<any>>
                    | Iterable<ReactNode>
                    | ReactPortal
                    | null
                    | undefined
                }) => (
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
                )
              )}
            </div>
          )}
        </div>
      </div>
    </AuthLayout>
  )
}

export default MealPlan
