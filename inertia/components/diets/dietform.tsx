import React from 'react'
import { useForm } from '@inertiajs/react'
import { DietFormData } from '../../types/diet'

const mealTypes = ['breakfast', 'lunch', 'dinner', 'snack'] as const
const nutritionChallenges = [
  'weight loss',
  'muscle gain',
  'maintain weight',
  'increase fiber',
  'low sodium',
  'low sugar',
  'increase iron',
] as const
const dietaryPreferences = [
  'balance diet',
  'lowcarb',
  'high protein',
  'vegetarian',
  'vegan',
  'paleo',
  'keto',
] as const

interface Props {
  initialValues?: Partial<DietFormData>
  onSubmit: (data: DietFormData) => void
  errors?: Record<string, string>
}

const DietForm: React.FC<Props> = ({ initialValues = {}, onSubmit, errors = {} }) => {
  const { data, setData, processing } = useForm<DietFormData>({
    name: initialValues.name ?? '',
    details: initialValues.details ?? '',
    mealType: initialValues.mealType ?? '',
    day: initialValues.day ?? '',
    calories: initialValues.calories ?? 0,
    fats: initialValues.fats ?? 0,
    proteins: initialValues.proteins ?? 0,
    carbs: initialValues.carbs ?? 0,
    nutritionChallenge: initialValues.nutritionChallenge ?? '',
    dietaryPreference: initialValues.dietaryPreference ?? '',
    waterIntake: initialValues.waterIntake ?? 0,
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    const numericFields = ['calories', 'fats', 'proteins', 'carbs', 'waterIntake']
    const parsedValue = numericFields.includes(name) ? parseFloat(value) || 0 : value
    setData(name as keyof DietFormData, parsedValue)
  }

  const renderError = (field: string) =>
    errors[field] && <div className="text-red-500 text-sm">{errors[field]}</div>

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(data)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl mx-auto p-4">
      {/* Day */}
      <div>
        <label className="block font-medium">Day</label>
        <input
          name="day"
          type="date"
          value={data.day}
          onChange={handleChange}
          className="w-full bg-gray-100 rounded-lg px-3 py-1.5"
        />
        {renderError('day')}
      </div>

      {/* Meal Type */}
      <div>
        <label className="block font-medium">Meal Type</label>
        <select
          name="mealType"
          value={data.mealType}
          onChange={handleChange}
          className="w-full bg-gray-100 rounded-lg px-3 py-1.5"
        >
          <option value="">Select Meal Type</option>
          {mealTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {renderError('mealType')}
      </div>

      {/* Name */}
      <div>
        <label className="block font-medium">Name</label>
        <input
          name="name"
          value={data.name}
          onChange={handleChange}
          className="w-full bg-gray-100 rounded-lg px-3 py-1.5"
        />
        {renderError('name')}
      </div>

      {/* Details */}
      <div>
        <label className="block font-medium">Details</label>
        <textarea
          name="details"
          value={data.details}
          onChange={handleChange}
          className="w-full bg-gray-100 rounded-lg px-3 py-1.5"
        />
        {renderError('details')}
      </div>

      {/* Nutrition Challenge */}
      <div>
        <label className="block font-medium">Nutrition Challenge</label>
        <select
          name="nutritionChallenge"
          value={data.nutritionChallenge}
          onChange={handleChange}
          className="w-full bg-gray-100 rounded-lg px-3 py-1.5"
        >
          <option value="">Select Nutrition Challenge</option>
          {nutritionChallenges.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {renderError('nutritionChallenge')}
      </div>

      {/* Dietary Preference */}
      <div>
        <label className="block font-medium">Dietary Preference</label>
        <select
          name="dietaryPreference"
          value={data.dietaryPreference}
          onChange={handleChange}
          className="w-full bg-gray-100 rounded-lg px-3 py-1.5"
        >
          <option value="">Select Dietary Preference</option>
          {dietaryPreferences.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {renderError('dietaryPreference')}
      </div>

      {/* Nutrients */}
      <div className="grid grid-cols-2 sm:grid-cols-2 gap-4">
        {[
          { name: 'calories', label: 'Calories (g)', min: 1, max: 5000 },
          { name: 'fats', label: 'Fats (g)', min: 1, max: 5000 },
          { name: 'carbs', label: 'Carbs (g)', min: 0, max: 500 },
          { name: 'proteins', label: 'Proteins (g)', min: 0, max: 500 },
        ].map(({ name, label, min, max }) => (
          <div key={name}>
            <label className="block font-medium">{label}</label>
            <input
              name={name}
              type="number"
              min={min}
              max={max}
              value={data[name as keyof DietFormData] as number}
              onChange={handleChange}
              className="w-full bg-gray-100 rounded-lg px-3 py-1.5"
            />
            {renderError(name)}
          </div>
        ))}
      </div>

      {/* Water Intake */}
      <div>
        <label className="block font-medium">Water Intake (L)</label>
        <input
          name="waterIntake"
          type="number"
          min={1}
          max={20}
          step={0.1}
          value={data.waterIntake}
          onChange={handleChange}
          className="w-full bg-gray-100 rounded-lg px-3 py-1.5"
        />
        {renderError('waterIntake')}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={processing}
        className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-900"
      >
        {processing ? 'Saving...' : 'Save'}
      </button>
    </form>
  )
}

export default DietForm
