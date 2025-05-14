'use client'

import { useState, useRef, useEffect } from 'react'
import { Link, usePage, router } from '@inertiajs/react'
import type { Diet } from '~/types/diet'
import {
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Search,
  MoreVertical,
  Utensils,
  Calendar,
  Eye,
  Edit,
  Trash,
} from 'lucide-react'
import AuthLayout from '~/layouts/auth'
import { format, addDays, subDays } from 'date-fns'
import { BiPlusCircle } from 'react-icons/bi'

interface PageProps {
  diets: {
    data: Diet[]
    meta: {
      current_page: number
      last_page: number
      per_page: number
      total: number
    }
  }
}

const DietsIndex = () => {
  const { diets } = usePage<PageProps>().props
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [activeTab, setActiveTab] = useState('my-food')
  const [activeMealType, setActiveMealType] = useState<string | null>(null)
  const [openDropdownId, setOpenDropdownId] = useState<number | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdownId(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this diet?')) {
      router.delete(`/diets/${id}`)
    }
  }

  const handlePageChange = (page: number) => {
    router.get('/diets', { page }, { preserveState: true })
  }

  const handleDateChange = (date: Date) => {
    setSelectedDate(date)
    router.get(
      '/diets',
      {
        date: format(date, 'yyyy-MM-dd'),
        meal_type: activeMealType || undefined,
      },
      { preserveState: true, preserveScroll: true }
    )
  }

  const navigateDate = (direction: 'prev' | 'next') => {
    const newDate = direction === 'prev' ? subDays(selectedDate, 1) : addDays(selectedDate, 1)
    setSelectedDate(newDate)
    router.get(
      '/diets',
      {
        date: format(newDate, 'yyyy-MM-dd'),
        meal_type: activeMealType || undefined,
      },
      { preserveState: true, preserveScroll: true }
    )
  }

  const handleMealTypeFilter = (mealType: string | null) => {
    setActiveMealType(mealType)
    router.get(
      '/diets',
      {
        date: format(selectedDate, 'yyyy-MM-dd'),
        meal_type: mealType || undefined,
      },
      { preserveState: true, preserveScroll: true }
    )
  }

  const getMealTypeStyle = (mealType: string) => {
    switch (mealType.toLowerCase()) {
      case 'breakfast':
        return 'bg-green-100 border-green-200'
      case 'lunch':
        return 'bg-amber-100 border-amber-200'
      case 'dinner':
        return 'bg-blue-100 border-blue-200'
      case 'snack':
        return 'bg-green-100 border-green-200'
      default:
        return 'bg-gray-100 border-gray-200'
    }
  }

  const getMealTypeIconColor = (mealType: string) => {
    switch (mealType.toLowerCase()) {
      case 'breakfast':
        return 'text-green-600'
      case 'lunch':
        return 'text-amber-600'
      case 'dinner':
        return 'text-blue-600'
      case 'snack':
        return 'text-purple-600'
      default:
        return 'text-gray-600'
    }
  }

  return (
    <AuthLayout>
      <div className="max-w-8xl mx-auto bg-white min-h-screen">
        {/* Header */}
        <header className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-2">
            <button className="p-2" aria-label="Back">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={() => document.getElementById('date-picker')?.showPicker()}
                className="flex items-center gap-1 text-sm font-medium"
              >
                <Calendar className="w-4 h-4 mr-1" />
                <span>{format(selectedDate, 'EEEE')}</span>
                <span className="text-xs text-gray-500">
                  {format(selectedDate, '· MMM d, yyyy')}
                </span>
              </button>
              <input
                type="date"
                id="date-picker"
                className="sr-only"
                onChange={(e) => e.target.valueAsDate && handleDateChange(e.target.valueAsDate)}
              />
            </div>
          </div>
          <button className="p-2" aria-label="Search">
            <Search className="w-5 h-5" />
          </button>
        </header>

        {/* Date Navigation */}
        <div className="flex items-center justify-between px-4 py-3 bg-gray-50">
          <button
            onClick={() => navigateDate('prev')}
            className="p-1 rounded-full hover:bg-gray-200"
            aria-label="Previous day"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <span className="text-sm font-medium">{format(selectedDate, 'MMMM d, yyyy')}</span>

          <button
            onClick={() => navigateDate('next')}
            className="p-1 rounded-full hover:bg-gray-200"
            aria-label="Next day"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b">
          <button
            className={`flex-1 py-3 text-center text-sm relative ${activeTab === 'my-food' ? 'text-black font-medium' : 'text-gray-500'}`}
            onClick={() => setActiveTab('my-food')}
          >
            My Food
            {activeTab === 'my-food' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-500"></div>
            )}
          </button>
        </div>

        {/* Meal Type Filters */}
        <div className="flex overflow-x-auto gap-2 p-4 border-b">
          <button
            onClick={() => handleMealTypeFilter(null)}
            className={`px-3 py-1.5 text-xs rounded-full whitespace-nowrap ${
              activeMealType === null ? 'bg-black text-white' : 'bg-white border text-gray-700'
            }`}
          >
            All
          </button>
          <button
            onClick={() => handleMealTypeFilter('breakfast')}
            className={`px-3 py-1.5 text-xs rounded-full whitespace-nowrap ${
              activeMealType === 'breakfast'
                ? 'bg-green-500 text-white'
                : 'bg-white border text-gray-700'
            }`}
          >
            Breakfast
          </button>
          <button
            onClick={() => handleMealTypeFilter('lunch')}
            className={`px-3 py-1.5 text-xs rounded-full whitespace-nowrap ${
              activeMealType === 'lunch'
                ? 'bg-amber-500 text-white'
                : 'bg-white border text-gray-700'
            }`}
          >
            Lunch
          </button>
          <button
            onClick={() => handleMealTypeFilter('dinner')}
            className={`px-3 py-1.5 text-xs rounded-full whitespace-nowrap ${
              activeMealType === 'dinner'
                ? 'bg-blue-500 text-white'
                : 'bg-white border text-gray-700'
            }`}
          >
            Dinner
          </button>
          <button
            onClick={() => handleMealTypeFilter('snack')}
            className={`px-3 py-1.5 text-xs rounded-full whitespace-nowrap ${
              activeMealType === 'snack'
                ? 'bg-purple-500 text-white'
                : 'bg-white border text-gray-700'
            }`}
          >
            Snack
          </button>
        </div>

        {/* View selector */}
        <div className="flex justify-between items-center p-4">
          <div className="flex gap-3">
            <button className="p-1 border rounded">
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="3" y="3" width="12" height="2" rx="0.5" fill="#333333" />
                <rect x="3" y="8" width="12" height="2" rx="0.5" fill="#333333" />
                <rect x="3" y="13" width="12" height="2" rx="0.5" fill="#333333" />
              </svg>
            </button>
            <button className="p-1 border rounded bg-gray-100">
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="3" y="3" width="4" height="4" rx="0.5" fill="#333333" />
                <rect x="11" y="3" width="4" height="4" rx="0.5" fill="#333333" />
                <rect x="3" y="11" width="4" height="4" rx="0.5" fill="#333333" />
                <rect x="11" y="11" width="4" height="4" rx="0.5" fill="#333333" />
              </svg>
            </button>
          </div>

          <Link
            href="/diets/create"
            className="flex items-center gap-1 px-4 py-1.5 text-sm text-white bg-gray-800 rounded-full no-underline"
          >
            <BiPlusCircle className="w-4 h-4 -ml-1 rotate-180" />
            <span>Create</span>
          </Link>
        </div>

        {/* Diet List */}
        {diets.data.length === 0 ? (
          <div className="flex flex-col items-center bg-gray-50  justify-center py-12 text-center">
            <p className="text-gray-500 mb-4">No meals found</p>
            <Link
              href="/diets/create"
              className="inline-flex items-center px-4 py-2 bg-black text-white rounded-full no-underline"
            >
              <BiPlusCircle className="w-4 h-4 mr-2 rotate-180" />
              Add your first meal
            </Link>
          </div>
        ) : (
          <div className="divide-y">
            {diets.data.map((diet) => (
              <div key={diet.id} className="flex items-center py-3 px-4">
                <div className={`mr-3 p-2 rounded-full ${getMealTypeIconColor(diet.mealType)}`}>
                  <Utensils className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-sm">{diet.name}</h3>
                  <div className="flex items-center text-xs text-gray-500 mt-1">
                    <span>{diet.calories} kcal</span>
                    <span className="mx-1.5">•</span>
                    <span>{diet.proteins}P</span>
                    <span className="mx-1">•</span>
                    <span>{diet.fats}F</span>
                    <span className="mx-1">•</span>
                    <span>{diet.carbs}C</span>
                  </div>
                </div>
                <div className="relative">
                  <button
                    className="p-2"
                    aria-label="Menu"
                    onClick={() => setOpenDropdownId(openDropdownId === diet.id ? null : diet.id)}
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>

                  {openDropdownId === diet.id && (
                    <div
                      ref={dropdownRef}
                      className="absolute right-0 top-full mt-1 w-32 bg-white shadow-lg rounded-md border z-10"
                    >
                      <Link
                        href={`/diets/${diet.id}`}
                        className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-50 w-full text-left"
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </Link>
                      <Link
                        href={`/diets/${diet.id}/edit`}
                        className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-50 w-full text-left"
                      >
                        <Edit className="w-4 h-4" />
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(diet.id)}
                        className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-50 w-full text-left text-red-600"
                      >
                        <Trash className="w-4 h-4" />
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {diets.meta.last_page > 1 && (
          <div className="flex justify-center py-6">
            <div className="flex items-center gap-2">
              <button
                onClick={() => handlePageChange(diets.meta.current_page - 1)}
                disabled={diets.meta.current_page === 1}
                className="p-2 rounded-full border bg-white disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Previous page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <span className="text-sm">
                {diets.meta.current_page} / {diets.meta.last_page}
              </span>

              <button
                onClick={() => handlePageChange(diets.meta.current_page + 1)}
                disabled={diets.meta.current_page === diets.meta.last_page}
                className="p-2 rounded-full border bg-white disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Next page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </AuthLayout>
  )
}

export default DietsIndex
