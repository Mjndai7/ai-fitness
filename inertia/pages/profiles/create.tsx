import { Link, useForm } from '@inertiajs/react'
import { FormEvent } from 'react'
import Notification from '../../components/ui/Notification'
import ErrorMessage from '../../components/ui/ErrorMessage'
import AuthLayout from '~/layouts/auth'

type ErrorProps = {
  message?: string
  detail?: string
}

type Props = {
  errors?: ErrorProps
}

export default function ProfileCreate({ errors = {} }: Props) {
  const {
    data,
    setData,
    post,
    processing,
    errors: formErrors,
  } = useForm({
    currentWeight: '',
    targetWeight: '',
    age: '',
    activityLevel: '' as 'sedentary' | 'light' | 'moderate' | 'active' | 'very active' | '',
    hasEquipment: '' as 'yes' | 'no' | '',
    doesExercise: '' as 'yes' | 'no' | '',
    restrictions: '',
    notes: '',
  })

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    post('/profiles', {
      onSuccess: () => {
        // Flash message handled by Notification
      },
    })
  }

  return (
    <AuthLayout>
      <div className="max-w-2xl mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Create Profile</h1>
        <Notification />
        {errors?.message && <ErrorMessage message={errors.message} detail={errors.detail} />}

        <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6 space-y-4">
          {[
            {
              label: 'Current Weight (kg)',
              key: 'currentWeight',
              type: 'number',
              required: true,
            },
            {
              label: 'Target Weight (kg)',
              key: 'targetWeight',
              type: 'number',
              required: true,
            },
            {
              label: 'Age',
              key: 'age',
              type: 'number',
              required: false,
            },
          ].map(({ label, key, type, required }) => (
            <div key={key}>
              <label className="block text-sm font-medium text-gray-700">{label}</label>
              <input
                type={type}
                value={data[key as keyof typeof data]}
                onChange={(e) => setData(key as keyof typeof data, e.target.value)}
                required={required}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
              />
              {formErrors[key] && <p className="text-red-500 text-sm">{formErrors[key]}</p>}
            </div>
          ))}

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

          {['hasEquipment', 'doesExercise'].map((key) => (
            <div key={key}>
              <label className="block text-sm font-medium text-gray-700">
                {key === 'hasEquipment' ? 'Has Equipment' : 'Does Exercise'}
              </label>
              <select
                value={data[key as keyof typeof data]}
                onChange={(e) => setData(key as keyof typeof data, e.target.value as any)}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
              >
                <option value="">Select</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
              {formErrors[key] && <p className="text-red-500 text-sm">{formErrors[key]}</p>}
            </div>
          ))}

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
              Create Profile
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
