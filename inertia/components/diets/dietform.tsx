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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(data)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl mx-auto p-4">
      {/* Name */}
      <div>
        <label className="block font-medium">Name</label>
        <input
          name="name"
          value={data.name}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        {errors.name && <div className="text-red-500 text-sm">{errors.name}</div>}
      </div>

      {/* Details */}
      <div>
        <label className="block font-medium">Details</label>
        <textarea
          name="details"
          value={data.details ?? ''}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        {errors.details && <div className="text-red-500 text-sm">{errors.details}</div>}
      </div>

      {/* Meal Type */}
      <div>
        <label className="block font-medium">Meal Type</label>
        <select
          name="mealType"
          value={data.mealType}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        >
          <option value="">Select Meal Type</option>
          {mealTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {errors.mealType && <div className="text-red-500 text-sm">{errors.mealType}</div>}
      </div>

      {/* Day */}
      <div>
        <label className="block font-medium">Day</label>
        <input
          name="day"
          type="date"
          value={data.day ?? ''}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        {errors.day && <div className="text-red-500 text-sm">{errors.day}</div>}
      </div>

      {/* Calories */}
      <div>
        <label className="block font-medium">Calories</label>
        <input
          name="calories"
          type="number"
          min={1}
          max={5000}
          value={data.calories}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        {errors.calories && <div className="text-red-500 text-sm">{errors.calories}</div>}
      </div>

      {/* Fats */}
      <div>
        <label className="block font-medium">Fats</label>
        <input
          name="fats"
          type="number"
          min={1}
          max={5000}
          value={data.fats}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        {errors.fats && <div className="text-red-500 text-sm">{errors.fats}</div>}
      </div>

      {/* Proteins */}
      <div>
        <label className="block font-medium">Proteins</label>
        <input
          name="proteins"
          type="number"
          min={0}
          max={500}
          value={data.proteins ?? 0}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        {errors.proteins && <div className="text-red-500 text-sm">{errors.proteins}</div>}
      </div>

      {/* Carbs */}
      <div>
        <label className="block font-medium">Carbs</label>
        <input
          name="carbs"
          type="number"
          min={0}
          max={500}
          value={data.carbs ?? 0}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        {errors.carbs && <div className="text-red-500 text-sm">{errors.carbs}</div>}
      </div>

      {/* Nutrition Challenge */}
      <div>
        <label className="block font-medium">Nutrition Challenge</label>
        <select
          name="nutritionChallenge"
          value={data.nutritionChallenge}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        >
          <option value="">Select Challenge</option>
          {nutritionChallenges.map((challenge) => (
            <option key={challenge} value={challenge}>
              {challenge}
            </option>
          ))}
        </select>
        {errors.nutritionChallenge && (
          <div className="text-red-500 text-sm">{errors.nutritionChallenge}</div>
        )}
      </div>

      {/* Dietary Preference */}
      <div>
        <label className="block font-medium">Dietary Preference</label>
        <select
          name="dietaryPreference"
          value={data.dietaryPreference}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        >
          <option value="">Select Preference</option>
          {dietaryPreferences.map((pref) => (
            <option key={pref} value={pref}>
              {pref}
            </option>
          ))}
        </select>
        {errors.dietaryPreference && (
          <div className="text-red-500 text-sm">{errors.dietaryPreference}</div>
        )}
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
          className="w-full border p-2 rounded"
        />
        {errors.waterIntake && <div className="text-red-500 text-sm">{errors.waterIntake}</div>}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={processing}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        {processing ? 'Saving...' : 'Save'}
      </button>
    </form>
  )
}

export default DietForm
