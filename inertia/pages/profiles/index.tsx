import { Link } from '@inertiajs/react'
import Notification from '~/components/ui/Notification'
import ErrorMessage from '~/components/ui/ErrorMessage'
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
  profile: Profile | null
  errors?: { message?: string; detail?: string } // make optional
}

export default function ProfileIndex({ profile, errors = {} }: Props) {
  return (
    <AuthLayout>
      <div className="max-w-2xl mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Your Profile</h1>
        <Notification />
        {errors.message && <ErrorMessage message={errors.message} detail={errors.detail} />}

        {profile ? (
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-2">Profile Details</h2>
            <p>
              <strong>Current Weight:</strong> {profile.currentWeight} kg
            </p>
            <p>
              <strong>Target Weight:</strong> {profile.targetWeight} kg
            </p>
            <p>
              <strong>Age:</strong> {profile.age ?? 'Not set'}
            </p>
            <p>
              <strong>Activity Level:</strong> {profile.activityLevel ?? 'Not set'}
            </p>
            <p>
              <strong>Has Equipment:</strong> {profile.hasEquipment ?? 'Not set'}
            </p>
            <p>
              <strong>Does Exercise:</strong> {profile.doesExercise ?? 'Not set'}
            </p>
            <p>
              <strong>Restrictions:</strong> {profile.restrictions ?? 'None'}
            </p>
            <p>
              <strong>Notes:</strong> {profile.notes ?? 'None'}
            </p>
            <div className="mt-4 flex space-x-2">
              <Link
                href="/profiles/show"
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                View Profile
              </Link>
              <Link
                href="/profiles/edit"
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
              >
                Edit Profile
              </Link>
            </div>
          </div>
        ) : (
          <div className="bg-white shadow rounded-lg p-6 text-center">
            <p className="text-gray-600 mb-4">You don't have a profile yet.</p>
            <Link
              href="/profiles/create"
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Create Profile
            </Link>
          </div>
        )}
      </div>
    </AuthLayout>
  )
}
