import React from 'react'
import { Link, usePage, router } from '@inertiajs/react'
import type { PageProps } from '@inertiajs/inertia'
import type { MealLog } from '~/types/meal-logs'

const Show = () => {
  const { mealLog } = usePage<PageProps<{ mealLog: MealLog }>>().props

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this meal log?')) {
      router.delete(`/meal_logs/${mealLog.id}`)
    }
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-semibold">Meal Log Details</h1>
        <div className="space-x-2">
          <Link href={`/meal_logs/${mealLog.id}/edit`} className="btn btn-blue">
            Edit
          </Link>
          <button onClick={handleDelete} className="btn btn-red">
            Delete
          </button>
          <Link href="/meal_logs" className="btn btn-gray">
            Back
          </Link>
        </div>
      </div>

      <table className="w-full border">
        <tbody>
          {Object.entries(mealLog).map(([key, value]) => (
            <tr key={key}>
              <td className="border p-2 font-medium capitalize">{key}</td>
              <td className="border p-2">{String(value)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Show
