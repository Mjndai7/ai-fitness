import { Link, useForm } from '@inertiajs/react'
import { FormEvent } from 'react'

import Notification from '../../components/ui/Notification'
import ErrorMessage from '../../components/ui/ErrorMessage'
import AuthLayout from '~/layouts/auth'

type Profile = {
  id: number
  currentWeight: number
  targetWeight: number
  age: number | null
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very active' | null
  hasEquipment: 'yes' | 'no' | null
  doesExercise: 'yes' | 'no' | null
  restrictions: string | null
  notes: string | null
}

type Props = {
  profile: Profile
  errors: { message?: string; detail?: string }
}

export default function ProfileEdit({ profile, errors }: Props) {
  const {
    data,
    setData,
    put,
    processing,
    errors: formErrors,
  } = useForm({
    currentWeight: profile.currentWeight.toString(),
    targetWeight: profile.targetWeight.toString(),
    age: profile.age?.toString() || '',
    activityLevel: profile.activityLevel || '',
    hasEquipment: profile.hasEquipment || '',
    doesExercise: profile.doesExercise || '',
    restrictions: profile.restrictions || '',
    notes: profile.notes || '',
  })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    put('/profiles', {
      onSuccess: () => {
        // Flash message handled by Notification
      },
    })
  }

  return (
    <AuthLayout>
      <div className="max-w-2xl mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Edit Profile</h1>
        <Notification />
        {errors.message && <ErrorMessage message={errors.message} detail={errors.detail} />}
        <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Current Weight (kg)</label>
            <input
              type="number"
              value={data.currentWeight}
              onChange={(e) => setData('currentWeight', e.target.value)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
              required
            />
            {formErrors.currentWeight && (
              <p className="text-red-500 text-sm">{formErrors.currentWeight}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Target Weight (kg)</label>
            <input
              type="number"
              value={data.targetWeight}
              onChange={(e) => setData('targetWeight', e.target.value)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
              required
            />
            {formErrors.targetWeight && (
              <p className="text-red-500 text-sm">{formErrors.targetWeight}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Age</label>
            <input
              type="number"
              value={data.age}
              onChange={(e) => setData('age', e.target.value)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
            />
            {formErrors.age && <p className="text-red-500 text-sm">{formErrors.age}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Activity Level</label>
            <select
              value={data.activityLevel}
              onChange={(e) => setData('activityLevel', e.target.value as any)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
            >
              <option value="">Select</option>
              <option value="sedentary">Sedentary</option>
              <option value="light">Light</option>
              <option value="moderate">Moderate</option>
              <option value="active">Active</option>
              <option value="very active">Very Active</option>
            </select>
            {formErrors.activityLevel && (
              <p className="text-red-500 text-sm">{formErrors.activityLevel}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Has Equipment</label>
            <select
              value={data.hasEquipment}
              onChange={(e) => setData('hasEquipment', e.target.value as any)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
            >
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
            {formErrors.hasEquipment && (
              <p className="text-red-500 text-sm">{formErrors.hasEquipment}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Does Exercise</label>
            <select
              value={data.doesExercise}
              onChange={(e) => setData('doesExercise', e.target.value as any)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
            >
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
            {formErrors.doesExercise && (
              <p className="text-red-500 text-sm">{formErrors.doesExercise}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Restrictions</label>
            <textarea
              value={data.restrictions}
              onChange={(e) => setData('restrictions', e.target.value)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
            />
            {formErrors.restrictions && (
              <p className="text-red-500 text-sm">{formErrors.restrictions}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Notes</label>
            <textarea
              value={data.notes}
              onChange={(e) => setData('notes', e.target.value)}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
            />
            {formErrors.notes && <p className="text-red-500 text-sm">{formErrors.notes}</p>}
          </div>
          <div className="flex space-x-2">
            <button
              type="submit"
              disabled={processing}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:bg-blue-300"
            >
              Save Changes
            </button>
            <Link
              href="/profiles"
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </AuthLayout>
  )
}
