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
import { GiMuscleUp as VitaminAIcon } from 'react-icons/gi'
import { IoLeaf as VitaminCIcon } from 'react-icons/io5'
import { FaBone as CalciumIcon } from 'react-icons/fa'
import { GiAnvil as IronIcon } from 'react-icons/gi'
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'
import { Button } from '~/components/ui/button'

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
  } = usePage().props as any

  // Daily recommended values (example values)
  const dailyValues = {
    calories: 2000,
    proteins: 50,
    carbs: 275,
    fats: 78,
    fiber: 28,
    vitaminA: 900, // mcg
    vitaminC: 90, // mg
    calcium: 1300, // mg
    iron: 18, // mg
  }

  // Calculate percentages of daily values
  const getPercentage = (value: number, recommended: number) => {
    return Math.round((value / recommended) * 100)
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
                Nutrition Facts
              </h1>
            </div>
            <p className="text-sm text-gray-500 mt-1">
              Comprehensive overview of your nutritional intake
            </p>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline" className="rounded-full border-gray-200">
              <Link href="/meal-logs/meal-plan" className="no-underline">
                View Meal Plan
              </Link>
            </Button>
            <Button asChild className="bg-gray-800 hover:bg-gray-900 text-white rounded-full">
              <Link href="/meal-logs/compare" className="no-underline">
                Compare with Goals
              </Link>
            </Button>
          </div>
        </div>

        {/* Nutrition Facts Card */}
        <Card className="border-gray-100">
          <CardHeader className="pb-2 border-b">
            <CardTitle className="text-xl font-bold">Nutrition Facts</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="space-y-4">
              {/* Macronutrients */}
              <div>
                <h3 className="font-medium mb-3">Macronutrients</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="bg-orange-100 p-2 rounded-full">
                        <FireIcon className="h-5 w-5 text-orange-500" />
                      </div>
                      <div>
                        <p className="font-medium">Calories</p>
                        <p className="text-sm text-gray-500">
                          {getPercentage(totalCalories, dailyValues.calories)}% of daily value
                        </p>
                      </div>
                    </div>
                    <p className="text-lg font-semibold">{totalCalories} kcal</p>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="bg-red-100 p-2 rounded-full">
                        <ProteinIcon className="h-5 w-5 text-red-500" />
                      </div>
                      <div>
                        <p className="font-medium">Protein</p>
                        <p className="text-sm text-gray-500">
                          {getPercentage(totalProteins, dailyValues.proteins)}% of daily value
                        </p>
                      </div>
                    </div>
                    <p className="text-lg font-semibold">{totalProteins}g</p>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="bg-yellow-100 p-2 rounded-full">
                        <CarbsIcon className="h-5 w-5 text-yellow-500" />
                      </div>
                      <div>
                        <p className="font-medium">Carbohydrates</p>
                        <p className="text-sm text-gray-500">
                          {getPercentage(totalCarbs, dailyValues.carbs)}% of daily value
                        </p>
                      </div>
                    </div>
                    <p className="text-lg font-semibold">{totalCarbs}g</p>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-100 p-2 rounded-full">
                        <FatsIcon className="h-5 w-5 text-blue-500" />
                      </div>
                      <div>
                        <p className="font-medium">Fats</p>
                        <p className="text-sm text-gray-500">
                          {getPercentage(totalFats, dailyValues.fats)}% of daily value
                        </p>
                      </div>
                    </div>
                    <p className="text-lg font-semibold">{totalFats}g</p>
                  </div>
                </div>
              </div>

              {/* Fiber */}
              <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-full">
                    <FireIcon className="h-5 w-5 text-green-500" />
                  </div>
                  <div>
                    <p className="font-medium">Dietary Fiber</p>
                    <p className="text-sm text-gray-500">
                      {getPercentage(totalFiber, dailyValues.fiber)}% of daily value
                    </p>
                  </div>
                </div>
                <p className="text-lg font-semibold">{totalFiber}g</p>
              </div>

              {/* Vitamins and Minerals */}
              <div>
                <h3 className="font-medium mb-3">Vitamins & Minerals</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="bg-amber-100 p-2 rounded-full">
                        <VitaminAIcon className="h-5 w-5 text-amber-500" />
                      </div>
                      <div>
                        <p className="font-medium">Vitamin A</p>
                        <p className="text-sm text-gray-500">
                          {getPercentage(totalVitaminA, dailyValues.vitaminA)}% of daily value
                        </p>
                      </div>
                    </div>
                    <p className="text-lg font-semibold">{totalVitaminA} mcg</p>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="bg-lime-100 p-2 rounded-full">
                        <VitaminCIcon className="h-5 w-5 text-lime-500" />
                      </div>
                      <div>
                        <p className="font-medium">Vitamin C</p>
                        <p className="text-sm text-gray-500">
                          {getPercentage(totalVitaminC, dailyValues.vitaminC)}% of daily value
                        </p>
                      </div>
                    </div>
                    <p className="text-lg font-semibold">{totalVitaminC} mg</p>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="bg-gray-100 p-2 rounded-full">
                        <CalciumIcon className="h-5 w-5 text-gray-500" />
                      </div>
                      <div>
                        <p className="font-medium">Calcium</p>
                        <p className="text-sm text-gray-500">
                          {getPercentage(totalCalcium, dailyValues.calcium)}% of daily value
                        </p>
                      </div>
                    </div>
                    <p className="text-lg font-semibold">{totalCalcium} mg</p>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="bg-stone-100 p-2 rounded-full">
                        <IronIcon className="h-5 w-5 text-stone-500" />
                      </div>
                      <div>
                        <p className="font-medium">Iron</p>
                        <p className="text-sm text-gray-500">
                          {getPercentage(totalIron, dailyValues.iron)}% of daily value
                        </p>
                      </div>
                    </div>
                    <p className="text-lg font-semibold">{totalIron} mg</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AuthLayout>
  )
}

export default NutritionFacts
