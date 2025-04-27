import React from 'react'
import { Head } from '@inertiajs/react'
import AuthLayout from '~/layouts/auth'

type MealLog = {
  id: number
  name: string
  calories: number
  proteins: number
  carbs: number
  fats: number
  diet?: { name: string }
  goal?: { name: string }
}

type Plan = {
  id: number
  name: string
  type: string
  goal?: { name: string; targetCaloricIntake: number }
  diet?: { name: string; proteins: number; carbs: number; fats: number }
}

type Props = {
  plan?: Plan
  mealLogs?: MealLog[]
  totalCalories?: number
  totalProteins?: number
  totalCarbs?: number
  totalFats?: number
  targetCalories?: number
  targetProteins?: number
  targetCarbs?: number
  targetFats?: number
  progress?: {
    calories: number
    proteins: number
    carbs: number
    fats: number
  }
  recommendations?: string[]
  errors?: { message: string; detail?: string }
}

export default function AnalyzeMealLogs({
  plan,
  mealLogs = [],
  totalCalories,
  totalProteins,
  totalCarbs,
  totalFats,
  targetCalories,
  targetProteins,
  targetCarbs,
  targetFats,
  progress,
  recommendations = [],
  errors,
}: Props) {
  return (
    <AuthLayout>
      <div className="p-6 max-w-4xl mx-auto">
        <Head title="Meal Plan Analysis" />
        <h1 className="text-3xl font-bold mb-4">Meal Plan Analysis</h1>

        {errors?.message && (
          <div className="bg-red-10 0 text-red-500  px-4 py-2 rounded-md mb-4">
            <strong>{errors.message}</strong>
            {errors.detail && <p className="text-sm">{errors.detail}</p>}
          </div>
        )}

        {plan && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold">Plan: {plan.name}</h2>
            {plan.goal?.name && <p className="text-gray-700">Goal: {plan.goal.name}</p>}
          </div>
        )}

        <div className="mb-6">
          <label className="font-medium">Selected Date:</label>
          <p>{new Date().toISOString().split('T')[0]}</p>
        </div>

        <div className="overflow-x-auto mb-6">
          <table className="w-full border-collapse border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-2">Nutrient</th>
                <th className="border p-2">Consumed</th>
                <th className="border p-2">Target</th>
                <th className="border p-2">Progress (%)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-2">Calories</td>
                <td className="border p-2">{totalCalories}</td>
                <td className="border p-2">{targetCalories}</td>
                <td className="border p-2">{progress?.calories.toFixed(1)}%</td>
              </tr>
              <tr>
                <td className="border p-2">Proteins</td>
                <td className="border p-2">{totalProteins}</td>
                <td className="border p-2">{targetProteins}</td>
                <td className="border p-2">{progress?.proteins.toFixed(1)}%</td>
              </tr>
              <tr>
                <td className="border p-2">Carbs</td>
                <td className="border p-2">{totalCarbs}</td>
                <td className="border p-2">{targetCarbs}</td>
                <td className="border p-2">{progress?.carbs.toFixed(1)}%</td>
              </tr>
              <tr>
                <td className="border p-2">Fats</td>
                <td className="border p-2">{totalFats}</td>
                <td className="border p-2">{targetFats}</td>
                <td className="border p-2">{progress?.fats.toFixed(1)}%</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-semibold">Recommendations</h3>
          <ul className="list-disc pl-6 text-gray-700">
            {recommendations.map((rec, i) => (
              <li key={i}>{rec}</li>
            ))}
          </ul>
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-semibold">Meal Logs</h3>
          <ul className="divide-y divide-gray-200">
            {mealLogs.map((log) => (
              <li key={log.id} className="py-2">
                <p className="font-medium">{log.name}</p>
                <p className="text-sm text-gray-600">
                  Calories: {log.calories}, Proteins: {log.proteins}, Carbs: {log.carbs}, Fats:{' '}
                  {log.fats}
                </p>
                {log.diet?.name && <p className="text-xs text-gray-500">Diet: {log.diet.name}</p>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AuthLayout>
  )
}
