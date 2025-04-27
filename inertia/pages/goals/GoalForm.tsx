'use client'

import type React from 'react'
import { useEffect, useState } from 'react'
import { useForm } from '@inertiajs/react'
import {
  validateCaloricIntake,
  validateCaloricDeficit,
  validateReps,
  validateDistance,
  validateTimeframe,
} from './validation'
import { Calendar, Dumbbell, Utensils, Target, AlertCircle } from 'lucide-react'

interface Goal {
  id?: number
  category?: string
  diet_id?: string
  challenge_id?: string
  primaryFocus?: string
  target_caloric_intake?: string
  target_caloric_deficit?: string
  target_reps?: string
  target_distance_km?: string
  timeframe_days?: string
}

interface FormData {
  category?: string
  diet_id?: string
  challenge_id?: string
  primaryFocus?: string
  target_caloric_intake?: string
  target_caloric_deficit?: string
  target_reps?: string
  target_distance_km?: string
  timeframe_days?: string
}

// Diet options
const DIET_OPTIONS = [
  { value: '1', label: 'Keto Diet' },
  { value: '2', label: 'Mediterranean Diet' },
  { value: '3', label: 'Paleo Diet' },
  { value: '4', label: 'Vegan Diet' },
  { value: '5', label: 'Intermittent Fasting' },
]

// Challenge options
const CHALLENGE_OPTIONS = [
  { value: '1', label: '30-Day Fitness Challenge' },
  { value: '2', label: 'Couch to 5K' },
  { value: '3', label: '100 Push-ups Challenge' },
  { value: '4', label: 'Yoga for 30 Days' },
  { value: '5', label: 'Marathon Training' },
]

// Diet focus options
const DIET_FOCUS_OPTIONS = [
  { value: 'lose weight', label: 'Lose Weight' },
  { value: 'build muscle', label: 'Build Muscle' },
  { value: 'keep fit', label: 'Keep Fit' },
]

// Challenge focus options
const CHALLENGE_FOCUS_OPTIONS = [
  { value: 'lose weight', label: 'Lose Weight' },
  { value: 'build muscle', label: 'Build Muscle' },
  { value: 'keep fit', label: 'Keep Fit' },
]

export default function GoalForm({
  goal = {} as Goal,
  errors = {},
  formData = {} as FormData,
}: {
  goal?: Goal
  errors?: Record<string, string>
  formData?: FormData
}) {
  // Determine initial active tab based on existing data
  const initialCategory = formData.category || goal.category || 'diet'
  const [activeTab, setActiveTab] = useState<'diet' | 'challenge'>(
    initialCategory as 'diet' | 'challenge'
  )

  // Form state
  const { data, setData, post, put, processing, setError, clearErrors } = useForm({
    category: activeTab,
    diet_id: formData.diet_id || goal.diet_id || '',
    challenge_id: formData.challenge_id || goal.challenge_id || '',
    primaryFocus: formData.primaryFocus || goal.primaryFocus || '',
    target_caloric_intake: formData.target_caloric_intake || goal.target_caloric_intake || '',
    target_caloric_deficit: formData.target_caloric_deficit || goal.target_caloric_deficit || '',
    target_reps: formData.target_reps || goal.target_reps || '',
    target_distance_km: formData.target_distance_km || goal.target_distance_km || '',
    timeframe_days: formData.timeframe_days || goal.timeframe_days || '',
  })

  // Local validation state
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})

  // Update category when tab changes
  useEffect(() => {
    setData('category', activeTab)
  }, [activeTab, setData])

  // Client-side validation
  const validateForm = (): boolean => {
    const errors: Record<string, string> = {}

    // Required fields based on active tab
    if (activeTab === 'diet' && !data.diet_id) {
      errors.diet_id = 'Diet plan is required'
    }

    if (activeTab === 'challenge' && !data.challenge_id) {
      errors.challenge_id = 'Challenge is required'
    }

    if (!data.primaryFocus) {
      errors.primaryFocus = 'Primary focus is required'
    }

    // Numeric validations
    if (activeTab === 'diet') {
      const intakeValidation = validateCaloricIntake(data.target_caloric_intake)
      if (!intakeValidation.isValid) {
        errors.target_caloric_intake = intakeValidation.error || 'Invalid caloric intake'
      }

      const deficitValidation = validateCaloricDeficit(data.target_caloric_deficit)
      if (!deficitValidation.isValid) {
        errors.target_caloric_deficit = deficitValidation.error || 'Invalid caloric deficit'
      }
    }

    if (activeTab === 'challenge') {
      const repsValidation = validateReps(data.target_reps)
      if (!repsValidation.isValid) {
        errors.target_reps = repsValidation.error || 'Invalid repetitions'
      }

      const distanceValidation = validateDistance(data.target_distance_km)
      if (!distanceValidation.isValid) {
        errors.target_distance_km = distanceValidation.error || 'Invalid distance'
      }
    }

    const timeframeValidation = validateTimeframe(data.timeframe_days)
    if (!timeframeValidation.isValid) {
      errors.timeframe_days = timeframeValidation.error || 'Invalid timeframe'
    }

    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form Data Before Validation:', data)

    if (!validateForm()) {
      console.log('Form Validation Failed')
      return
    }

    // Transform and parse the data to match backend field names and types
    const transformedData = {
      category: data.category,
      dietId: data.diet_id ? parseInt(data.diet_id) : null,
      challengeId: data.challenge_id ? parseInt(data.challenge_id) : null,
      primaryFocus: data.primaryFocus || null,
      targetCaloricIntake: data.target_caloric_intake ? parseInt(data.target_caloric_intake) : null,
      targetCaloricDeficit: data.target_caloric_deficit
        ? parseInt(data.target_caloric_deficit)
        : null,
      targetReps: data.target_reps ? parseInt(data.target_reps) : null,
      targetDistanceKm: data.target_distance_km ? parseFloat(data.target_distance_km) : null,
      timeframeDays: data.timeframe_days ? parseInt(data.timeframe_days) : null,
    }
    console.log('Transformed Data:', transformedData)

    // Remove any null values to prevent sending them
    const cleanedData = Object.fromEntries(
      Object.entries(transformedData).filter(([_, value]) => value !== null)
    )
    console.log('Cleaned Data (Being Sent to Backend):', cleanedData)

    if (goal.id) {
      console.log(`Updating Goal ${goal.id} with:`, cleanedData)
      put(`/goals/${goal.id}`, cleanedData)
    } else {
      console.log('Creating New Goal with:', cleanedData)
      post('/goals', cleanedData)
    }
  }

  // Get focus options based on active tab
  const getFocusOptions = () => {
    if (activeTab === 'diet') {
      return DIET_FOCUS_OPTIONS
    } else {
      return CHALLENGE_FOCUS_OPTIONS
    }
  }

  // Helper to show error message
  const showError = (field: string) => {
    const errorMessage = errors[field] || validationErrors[field]
    if (!errorMessage) return null

    return (
      <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
        <AlertCircle className="h-4 w-4" />
        {errorMessage}
      </p>
    )
  }

  // Common input styles
  const inputStyles =
    'block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 py-4 px-3 text-base'
  const selectStyles =
    'block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 py-4 px-3 pr-10 text-base'

  return (
    <form onSubmit={handleSubmit} className="space-y-6 w-full max-w-2xl">
      {/* Tabbed Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex -mb-px" aria-label="Tabs">
          <button
            type="button"
            onClick={() => setActiveTab('diet')}
            className={`w-1/2 py-4 px-1 text-center border-b-2 font-medium text-sm ${
              activeTab === 'diet'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } transition-colors`}
            aria-current={activeTab === 'diet' ? 'page' : undefined}
          >
            <div className="flex items-center justify-center gap-2">
              <Utensils
                className={`h-5 w-5 ${activeTab === 'diet' ? 'text-blue-500' : 'text-gray-400'}`}
              />
              <span>Diet Plan</span>
            </div>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('challenge')}
            className={`w-1/2 py-4 px-1 text-center border-b-2 font-medium text-sm ${
              activeTab === 'challenge'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } transition-colors`}
            aria-current={activeTab === 'challenge' ? 'page' : undefined}
          >
            <div className="flex items-center justify-center gap-2">
              <Dumbbell
                className={`h-5 w-5 ${activeTab === 'challenge' ? 'text-blue-500' : 'text-gray-400'}`}
              />
              <span>Challenge</span>
            </div>
          </button>
        </nav>
      </div>

      <div className="pt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Diet Tab Content */}
          {activeTab === 'diet' && (
            <>
              {/* Diet Selection */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                  <Utensils className="h-4 w-4 text-gray-500" />
                  Diet Plan
                </label>
                <div className="relative">
                  <select
                    value={data.diet_id}
                    onChange={(e) => setData('diet_id', e.target.value)}
                    className={selectStyles}
                  >
                    <option value="">Select a diet plan</option>
                    {DIET_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                    <svg
                      className="h-4 w-4 fill-current"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                    </svg>
                  </div>
                </div>
                {showError('diet_id')}
              </div>

              {/* Primary Focus for Diet */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                  <Target className="h-4 w-4 text-gray-500" />
                  Primary Focus
                </label>
                <div className="relative">
                  <select
                    value={data.primaryFocus}
                    onChange={(e) => setData('primaryFocus', e.target.value)}
                    className={selectStyles}
                  >
                    <option value="">Select primary focus</option>
                    {getFocusOptions().map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                    <svg
                      className="h-4 w-4 fill-current"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                    </svg>
                  </div>
                </div>
                {showError('primaryFocus')}
              </div>

              {/* Diet-specific fields */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Target Caloric Intake
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <input
                    type="number"
                    value={data.target_caloric_intake}
                    onChange={(e) => setData('target_caloric_intake', e.target.value)}
                    className={inputStyles + ' pr-12'}
                    placeholder="2000"
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <span className="text-gray-500 sm:text-sm">kcal</span>
                  </div>
                </div>
                {showError('target_caloric_intake')}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Target Caloric Deficit
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <input
                    type="number"
                    value={data.target_caloric_deficit}
                    onChange={(e) => setData('target_caloric_deficit', e.target.value)}
                    className={inputStyles + ' pr-12'}
                    placeholder="500"
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <span className="text-gray-500 sm:text-sm">kcal</span>
                  </div>
                </div>
                {showError('target_caloric_deficit')}
              </div>
            </>
          )}

          {/* Challenge Tab Content */}
          {activeTab === 'challenge' && (
            <>
              {/* Challenge Selection */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                  <Dumbbell className="h-4 w-4 text-gray-500" />
                  Challenge
                </label>
                <div className="relative">
                  <select
                    value={data.challenge_id}
                    onChange={(e) => setData('challenge_id', e.target.value)}
                    className={selectStyles}
                  >
                    <option value="">Select a challenge</option>
                    {CHALLENGE_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                    <svg
                      className="h-4 w-4 fill-current"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                    </svg>
                  </div>
                </div>
                {showError('challenge_id')}
              </div>

              {/* Primary Focus for Challenge */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                  <Target className="h-4 w-4 text-gray-500" />
                  Primary Focus
                </label>
                <div className="relative">
                  <select
                    value={data.primaryFocus}
                    onChange={(e) => setData('primaryFocus', e.target.value)}
                    className={selectStyles}
                  >
                    <option value="">Select primary focus</option>
                    {getFocusOptions().map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                    <svg
                      className="h-4 w-4 fill-current"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                    </svg>
                  </div>
                </div>
                {showError('primaryFocus')}
              </div>

              {/* Challenge-specific fields */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Target Repetitions
                </label>
                <input
                  type="number"
                  value={data.target_reps}
                  onChange={(e) => setData('target_reps', e.target.value)}
                  className={inputStyles}
                  placeholder="100"
                />
                {showError('target_reps')}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Target Distance
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <input
                    type="number"
                    step="0.1"
                    value={data.target_distance_km}
                    onChange={(e) => setData('target_distance_km', e.target.value)}
                    className={inputStyles + ' pr-10'}
                    placeholder="5.0"
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <span className="text-gray-500 sm:text-sm">km</span>
                  </div>
                </div>
                {showError('target_distance_km')}
              </div>
            </>
          )}

          {/* Timeframe - Always visible in both tabs */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
              <Calendar className="h-4 w-4 text-gray-500" />
              Timeframe
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <input
                type="number"
                value={data.timeframe_days}
                onChange={(e) => setData('timeframe_days', e.target.value)}
                className={inputStyles + ' pr-12'}
                placeholder="30"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <span className="text-gray-500 sm:text-sm">days</span>
              </div>
            </div>
            {showError('timeframe_days')}
          </div>
        </div>
      </div>

      <div className="pt-4">
        <button
          type="submit"
          disabled={processing}
          className="w-full md:w-auto bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center justify-center gap-2 font-medium"
        >
          {processing ? (
            <svg
              className="animate-spin h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
          ) : null}
          {goal.id ? 'Update Goal' : 'Create Goal'}
        </button>
      </div>
    </form>
  )
}
