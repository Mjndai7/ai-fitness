'use client'

import type React from 'react'
import { usePage, Link, router } from '@inertiajs/react'
import type { Diet } from '~/types/diet'
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react'
import AuthLayout from '~/layouts/auth'

interface PageProps {
  diet: Diet
}

const ShowDiet: React.FC = () => {
  const { diet } = usePage<PageProps>().props

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this diet?')) {
      router.delete(`/diets/${diet.id}`)
    }
  }

  return (
    <AuthLayout>
      <div className="max-w-4xl mx-auto p-6">
        <div className="mb-6">
          <Link
            href="/diets"
            className="inline-flex items-center text-gray-600 hover:text-gray-900 transition"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Diets
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-2xl font-bold text-gray-800 mb-1">{diet.name}</h1>
                <p className="text-gray-500">{diet.mealType}</p>
              </div>
            </div>
          </div>

          {/* Nutritional Information */}
          <div className="p-6 bg-gray-50 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-800 mb-4">Nutritional Information</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
                <div className="text-sm text-gray-500 mb-1">Calories</div>
                <div className="text-2xl font-bold text-gray-800">{diet.calories}</div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
                <div className="text-sm text-gray-500 mb-1">Protein</div>
                <div className="text-2xl font-bold text-gray-800">
                  {diet.proteins}
                  <span className="text-sm font-normal">g</span>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
                <div className="text-sm text-gray-500 mb-1">Carbs</div>
                <div className="text-2xl font-bold text-gray-800">
                  {diet.carbs}
                  <span className="text-sm font-normal">g</span>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
                <div className="text-sm text-gray-500 mb-1">Fats</div>
                <div className="text-2xl font-bold text-gray-800">
                  {diet.fats}
                  <span className="text-sm font-normal">g</span>
                </div>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="p-6">
            <div className="mb-6">
              <h2 className="text-lg font-medium text-gray-800 mb-3">Description</h2>
              <div className="prose max-w-none text-gray-700">
                {diet.details || (
                  <span className="text-gray-400 italic">No description provided</span>
                )}
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-lg font-medium text-gray-800 mb-3">Nutrition Challenge</h2>
              <div className="bg-green-50 border border-green-100 rounded-lg p-4 text-gray-700">
                {diet.nutritionChallenge || (
                  <span className="text-gray-400 italic">No challenge specified</span>
                )}
              </div>
              <div className="flex gap-3 mt-4">
                <Link
                  href={`/diets/${diet.id}/edit`}
                  className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition"
                >
                  <Pencil className="w-4 h-4 mr-2" />
                  Edit
                </Link>
                <button
                  onClick={handleDelete}
                  className="inline-flex items-center px-3 py-2 border border-red-300 text-sm font-medium rounded-md text-red-700 bg-white hover:bg-red-50 transition"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AuthLayout>
  )
}

export default ShowDiet
