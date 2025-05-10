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
import { MdRestaurant, MdErrorOutline } from 'react-icons/md'
import { BiDumbbell } from 'react-icons/bi'

interface Goal {
  id?: number
  category?: string
  dietId?: string | number
  challengeId?: string | number
  primaryFocus?: string
  targetCaloricIntake?: string | number
  targetCaloricDeficit?: string | number
  targetReps?: string | number
  targetDistanceKm?: string | number
  timeframeDays?: string | number
}

interface FormData {
  category?: string
  dietId?: string | number
  challengeId?: string | number
  primaryFocus?: string
  targetCaloricIntake?: string | number
  targetCaloricDeficit?: string | number
  targetReps?: string | number
  targetDistanceKm?: string | number
  timeframeDays?: string | number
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

  // Form state - IMPORTANT: Using camelCase field names to match backend
  const { data, setData, post, put, processing, setError, clearErrors } = useForm({
    category: activeTab,
    dietId: formData.dietId || goal.dietId || '',
    challengeId: formData.challengeId || goal.challengeId || '',
    primaryFocus: formData.primaryFocus || goal.primaryFocus || '',
    targetCaloricIntake: formData.targetCaloricIntake || goal.targetCaloricIntake || '',
    targetCaloricDeficit: formData.targetCaloricDeficit || goal.targetCaloricDeficit || '',
    targetReps: formData.targetReps || goal.targetReps || '',
    targetDistanceKm: formData.targetDistanceKm || goal.targetDistanceKm || '',
    timeframeDays: formData.timeframeDays || goal.timeframeDays || '',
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
    if (activeTab === 'diet' && !data.dietId) {
      errors.dietId = 'Diet plan is required'
    }

    if (activeTab === 'challenge' && !data.challengeId) {
      errors.challengeId = 'Challenge is required'
    }

    if (!data.primaryFocus) {
      errors.primaryFocus = 'Primary focus is required'
    }

    // Numeric validations
    if (activeTab === 'diet') {
      const intakeValidation = validateCaloricIntake(data.targetCaloricIntake as string)
      if (!intakeValidation.isValid) {
        errors.targetCaloricIntake = intakeValidation.error || 'Invalid caloric intake'
      }
    }

    if (activeTab === 'challenge') {
      const deficitValidation = validateCaloricDeficit(data.targetCaloricDeficit as string)
      if (!deficitValidation.isValid) {
        errors.targetCaloricDeficit = deficitValidation.error || 'Invalid caloric deficit'
      }

      const repsValidation = validateReps(data.targetReps as string)
      if (!repsValidation.isValid) {
        errors.targetReps = repsValidation.error || 'Invalid repetitions'
      }

      const distanceValidation = validateDistance(data.targetDistanceKm as string)
      if (!distanceValidation.isValid) {
        errors.targetDistanceKm = distanceValidation.error || 'Invalid distance'
      }
    }

    const timeframeValidation = validateTimeframe(data.timeframeDays as string)
    if (!timeframeValidation.isValid) {
      errors.timeframeDays = timeframeValidation.error || 'Invalid timeframe'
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

    // Parse numeric values but keep field names in camelCase to match backend
    const parsedData = {
      category: data.category,
      dietId: data.dietId ? Number.parseInt(data.dietId.toString()) : undefined,
      challengeId: data.challengeId ? Number.parseInt(data.challengeId.toString()) : undefined,
      primaryFocus: data.primaryFocus,
      targetCaloricIntake: data.targetCaloricIntake
        ? Number.parseInt(data.targetCaloricIntake.toString())
        : undefined,
      targetCaloricDeficit: data.targetCaloricDeficit
        ? Number.parseInt(data.targetCaloricDeficit.toString())
        : undefined,
      targetReps: data.targetReps ? Number.parseInt(data.targetReps.toString()) : undefined,
      targetDistanceKm: data.targetDistanceKm
        ? Number.parseFloat(data.targetDistanceKm.toString())
        : undefined,
      timeframeDays: data.timeframeDays
        ? Number.parseInt(data.timeframeDays.toString())
        : undefined,
    }

    console.log('Parsed Data (Being Sent to Backend):', parsedData)

    if (goal.id) {
      console.log(`Updating Goal ${goal.id} with:`, parsedData)
      put(`/goals/${goal.id}`, {
        data: parsedData,
        onSuccess: () => (window.location.href = '/goals'),
      })
    } else {
      console.log('Creating New Goal with:', parsedData)
      post('/goals', {
        ...parsedData,
        onSuccess: () => (window.location.href = '/goals'),
      })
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
        <MdErrorOutline className="h-4 w-4" />
        {errorMessage}
      </p>
    )
  }

  // Styled input components
  const InputField = ({
    label,
    name,
    value,
    onChange,
    placeholder = 'optional',
    type = 'text',
    unit = null,
    step = null,
  }: {
    label: string
    name: string
    value: string
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    placeholder?: string
    type?: string
    unit?: string | null
    step?: string | null
  }) => (
    <div className="mb-4">
      <label className="block text-gray-700 text-sm font-medium mb-2">{label}</label>
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          step={step ?? undefined}
          className="w-full bg-gray-100 rounded-lg px-3 py-2"
        />
        {unit && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <span className="text-gray-500 text-sm">{unit}</span>
          </div>
        )}
      </div>
    </div>
  )

  const SelectField = ({
    label,
    name,
    value,
    onChange,
    options,
    placeholder = 'Select an option',
  }: {
    label: string
    name: string
    value: string
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
    options: Array<{ value: string; label: string }>
    placeholder?: string
  }) => (
    <div className="mb-4">
      <label className="block text-gray-700 text-sm font-medium mb-2">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={onChange}
          className="w-full bg-gray-100 rounded-lg px-3 py-2"
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500"></div>
      </div>
    </div>
  )

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl bg-white rounded-lg">
      {/* Tabbed Navigation */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex -mb-px" aria-label="Tabs">
          <button
            type="button"
            onClick={() => setActiveTab('diet')}
            className={`w-1/2 py-3 px-1 text-center border-b-2 font-medium text-sm ${
              activeTab === 'diet'
                ? 'border-gray-800 text-gray-800'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } transition-colors`}
            aria-current={activeTab === 'diet' ? 'page' : undefined}
          >
            <div className="flex items-center justify-center gap-2">
              <MdRestaurant
                className={`h-5 w-5 ${activeTab === 'diet' ? 'text-gray-800' : 'text-gray-400'}`}
              />
              <span>Diet Plan</span>
            </div>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('challenge')}
            className={`w-1/2 py-3 px-1 text-center border-b-2 font-medium text-sm ${
              activeTab === 'challenge'
                ? 'border-gray-800 text-gray-800'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } transition-colors`}
            aria-current={activeTab === 'challenge' ? 'page' : undefined}
          >
            <div className="flex items-center justify-center gap-2">
              <BiDumbbell
                className={`h-5 w-5 ${activeTab === 'challenge' ? 'text-gray-800' : 'text-gray-400'}`}
              />
              <span>Challenge</span>
            </div>
          </button>
        </nav>
      </div>

      <div className="px-4">
        {/* Diet Tab Content */}
        {activeTab === 'diet' && (
          <div className="space-y-4">
            <SelectField
              label="Diet Plan"
              name="dietId"
              value={data.dietId as string}
              onChange={(e) => setData('dietId', e.target.value)}
              options={DIET_OPTIONS}
              placeholder="Select a diet plan"
            />
            {showError('dietId')}

            <SelectField
              label="Primary Focus"
              name="primaryFocus"
              value={data.primaryFocus as string}
              onChange={(e) => setData('primaryFocus', e.target.value)}
              options={getFocusOptions()}
              placeholder="Select primary focus"
            />
            {showError('primaryFocus')}

            <InputField
              label="Target Caloric Intake"
              name="targetCaloricIntake"
              value={data.targetCaloricIntake as string}
              onChange={(e) => setData('targetCaloricIntake', e.target.value)}
              placeholder="Enter target calories"
              type="number"
              unit="kcal"
            />
            {showError('targetCaloricIntake')}
          </div>
        )}

        {/* Challenge Tab Content */}
        {activeTab === 'challenge' && (
          <div className="space-y-4">
            <SelectField
              label="Challenge"
              name="challengeId"
              value={data.challengeId as string}
              onChange={(e) => setData('challengeId', e.target.value)}
              options={CHALLENGE_OPTIONS}
              placeholder="Select a challenge"
            />
            {showError('challengeId')}

            <SelectField
              label="Primary Focus"
              name="primaryFocus"
              value={data.primaryFocus as string}
              onChange={(e) => setData('primaryFocus', e.target.value)}
              options={getFocusOptions()}
              placeholder="Select primary focus"
            />
            {showError('primaryFocus')}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <InputField
                  label="Target Repetitions"
                  name="targetReps"
                  value={data.targetReps as string}
                  onChange={(e) => setData('targetReps', e.target.value)}
                  placeholder="Enter target reps"
                  type="number"
                />
                {showError('targetReps')}
              </div>

              <div>
                <InputField
                  label="Target Distance (Km)"
                  name="targetDistanceKm"
                  value={data.targetDistanceKm as string}
                  onChange={(e) => setData('targetDistanceKm', e.target.value)}
                  placeholder="Enter distance"
                  type="number"
                  step="0.1"
                  unit="km"
                />
                {showError('targetDistanceKm')}
              </div>
            </div>

            <InputField
              label="Target Caloric Deficit (g)"
              name="targetCaloricDeficit"
              value={data.targetCaloricDeficit as string}
              onChange={(e) => setData('targetCaloricDeficit', e.target.value)}
              placeholder="Enter caloric deficit"
              type="number"
              unit="kcal"
            />
            {showError('targetCaloricDeficit')}
          </div>
        )}

        {/* Timeframe - Always visible in both tabs */}
        <div className="mt-6 mb-8">
          <InputField
            label="Timeframe (Days)"
            name="timeframeDays"
            value={data.timeframeDays as string}
            onChange={(e) => setData('timeframeDays', e.target.value)}
            placeholder="Enter days"
            type="number"
            unit="days"
          />
          {showError('timeframeDays')}
        </div>

        <div className="py-4 border-t border-gray-100">
          <button
            type="submit"
            disabled={processing}
            className="w-full bg-gray-800 text-white w-fit px-6 py-2 rounded-lg hover:bg-gray-900 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center justify-center gap-2 font-medium"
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
      </div>
    </form>
  )
}
