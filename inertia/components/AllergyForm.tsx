import { FormEventHandler } from 'react'
import { useForm } from '@inertiajs/react'
import { Allergy, AllergyType } from '~/pages/plans/types'

// Enum for allergy types
const allergyOptions: AllergyType[] = [
  'none',
  'dairy',
  'eggs',
  'nuts',
  'soy',
  'wheat',
  'shellfish',
  'gluten',
  'lactose',
]

// Type for the form data
interface AllergyFormData {
  foodAllergiesIntolerances: AllergyType[] // Array of selected allergy types
}

interface Props {
  allergy?: Allergy
}

export default function AllergyForm({ allergy }: Props) {
  // Use the typed form data structure for useForm hook
  const { data, setData, post, put, processing, errors } = useForm<AllergyFormData>({
    foodAllergiesIntolerances: allergy?.foodAllergiesIntolerances || [],
  })

  const handleSubmit: FormEventHandler = (e) => {
    e.preventDefault()

    // Ensure the data is sent as an array (in case it's not)
    const allergiesArray = Array.isArray(data.foodAllergiesIntolerances)
      ? data.foodAllergiesIntolerances
      : [data.foodAllergiesIntolerances]

    // Log the form data before submitting
    console.log('Form data being submitted:', allergiesArray)

    // Check if it is an update or a create operation
    if (allergy) {
      console.log(`Updating allergy with ID: ${allergy.foodAllergiesIntolerances}`)
      put(`/allergies/${allergy.id}`, {
        data: { foodAllergiesIntolerances: allergiesArray },
      })
    } else {
      console.log('Adding a new allergy')
      post('/allergies', { data: { foodAllergiesIntolerances: allergiesArray } })
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="block text-sm font-medium">Select Allergy Type</label>
      <select
        value={data.foodAllergiesIntolerances[0] || ''}
        onChange={(e) => setData('foodAllergiesIntolerances', [e.target.value])}
        className="w-full bg-gray-100 rounded-lg px-3 py-2"
      >
        <option value="">-- Choose an allergy --</option>
        {allergyOptions.map((type) => (
          <option key={type} value={type}>
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </option>
        ))}
      </select>
      {errors.foodAllergiesIntolerances && (
        <p className="text-red-500 text-sm">{errors.foodAllergiesIntolerances}</p>
      )}
      <button
        type="submit"
        disabled={processing}
        className="w-full bg-gray-100 rounded-lg px-3 py-2"
      >
        {allergy ? 'Update Allergy' : 'Add Allergy'}
      </button>
    </form>
  )
}
