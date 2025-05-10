'use client'
import { Link, usePage, router } from '@inertiajs/react'
import type { PageProps } from '@inertiajs/inertia'
import type { MealLog } from '~/types/meal-logs'
import { FiClock, FiCalendar, FiTag, FiEdit, FiTrash2, FiChevronLeft } from 'react-icons/fi'
import AuthLayout from '~/layouts/auth'

const Show = () => {
  const { mealLog } = usePage<PageProps<{ mealLog: MealLog }>>().props

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this meal log?')) {
      router.delete(`/meal-logs/${mealLog.id}`)
    }
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(date)
  }

  return (
    <AuthLayout>
      <div className="p-4 max-w-lg mx-auto text-sm bg-white">
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 sm:p-6">
          <Link
            href="/meal-logs"
            className="flex items-center text-gray-700 mb-3 sm:mb-4 text-xs sm:text-sm no-underline"
          >
            <FiChevronLeft className="w-4 h-4 mr-1" />
            Back to Meal Logs
          </Link>

          <h1 className="text-xl sm:text-2xl font-bold mb-2 break-words">
            {mealLog.name || 'Meal Log'}
          </h1>
          {mealLog.description && (
            <p className="text-gray-600 mb-3 sm:mb-4 break-words text-sm">{mealLog.description}</p>
          )}

          <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
            {mealLog.category && (
              <div className="flex items-center text-gray-600">
                <FiTag className="w-4 h-4 mr-2" />
                <span>{mealLog.category}</span>
              </div>
            )}

            {mealLog.calories && (
              <div className="flex items-center text-gray-600">
                <FiClock className="w-4 h-4 mr-2" />
                <span>{mealLog.calories} calories</span>
              </div>
            )}

            {mealLog.created_at && (
              <div className="flex items-center text-gray-600">
                <FiCalendar className="w-4 h-4 mr-2" />
                <span>{formatDate(mealLog.created_at)}</span>
              </div>
            )}
          </div>

          {mealLog.progress !== undefined && (
            <div className="mb-4 sm:mb-6">
              <div className="flex justify-between text-xs sm:text-sm mb-1">
                <span>Progress</span>
                <span>{mealLog.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full"
                  style={{ width: `${mealLog.progress}%` }}
                />
              </div>
            </div>
          )}

          <div className="mt-5 border-t pt-3">
            <h2 className="text-base sm:text-lg font-semibold mb-2">Details</h2>
            <div className="space-y-1">
              {Object.entries(mealLog).map(([key, value]) => {
                if (
                  [
                    'name',
                    'description',
                    'category',
                    'calories',
                    'progress',
                    'created_at',
                  ].includes(key)
                ) {
                  return null
                }
                return (
                  <div key={key} className="flex justify-between text-xs sm:text-sm">
                    <span className="text-gray-600 capitalize break-words">
                      {key.replace(/_/g, ' ')}
                    </span>
                    <span className="font-medium break-words">{String(value)}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
        <div className="flex space-x-2 mt-4">
          <Link
            href={`/meal-logs/${mealLog.id}/edit`}
            className="flex items-center justify-center w-fit py-2 px-8 bg-gray-800 text-white text-xs sm:text-sm rounded-md hover:bg-gray-900 no-underline rounded"
          >
            <FiEdit className="w-4 h-4 mr-2" />
            Edit
          </Link>
          <button
            onClick={handleDelete}
            className="flex items-center justify-center p-2 bg-white text-red-600 rounded-md hover:bg-red-200"
          >
            <FiTrash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </AuthLayout>
  )
}

export default Show
