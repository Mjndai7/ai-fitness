'use client'

import type React from 'react'
import { Link, usePage, router } from '@inertiajs/react'
import type { Diet } from '~/types/diet'
import { PlusCircle } from 'lucide-react'
import AuthLayout from '~/layouts/auth'

interface PageProps {
  diets: {
    data: Diet[]
    meta: any
  }
}

const DietsIndex: React.FC = () => {
  const { diets } = usePage<PageProps>().props

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this diet?')) {
      router.delete(`/diets/${id}`)
    }
  }

  return (
    <AuthLayout>
      <div className="p-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Diets</h1>
          <Link
            href="/diets/create"
            className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
          >
            <PlusCircle className="mr-2 w-4 h-4" />
            Create New Diet
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {diets.data.map((diet) => (
            <div
              key={diet.id}
              className="border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow transition bg-white"
            >
              <h2 className="text-xl font-semibold mb-4 text-gray-800">{diet.name}</h2>

              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-1">Meal Type</div>
                <div className="font-medium">{diet.mealType}</div>
              </div>

              <div className="grid grid-cols-4 gap-3 mb-4">
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-1">Calories</div>
                  <div className="font-medium">{diet.calories}</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-1">Protein</div>
                  <div className="font-medium">{diet.proteins}g</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-1">Carbs</div>
                  <div className="font-medium">{diet.carbs}g</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-1">Fats</div>
                  <div className="font-medium">{diet.fats}g</div>
                </div>
              </div>

              <div className="mb-5">
                <div className="text-sm text-gray-500 mb-1">Challenge</div>
                <div className="font-medium">{diet.nutritionChallenge}</div>
              </div>

              <div className="flex justify-between border-t pt-4 mt-auto">
                <Link
                 
                 
                
                  href={`/diets/${diet.id}`}
                  className="text-sm text-gray-600 hover:text-gray-900 font-medium"
                >
                 
                 
                
                  View
                </Link>
                <Link
                  href={`/diets/${diet.id}/edit`}
                  className="text-sm text-gray-600 hover:text-gray-900 font-medium"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(diet.id)}
                  className="text-sm text-red-600 hover:text-red-800 font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {diets.data.length === 0 && (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-500 mb-4">No diets found</p>
            <Link
              href="/diets/create"
              className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
            >
              Create your first diet
            </Link>
          </div>
        )}
      </div>
    </AuthLayout>
  )
}

export default DietsIndex
