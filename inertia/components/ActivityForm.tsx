import { Link, useForm } from '@inertiajs/react'
import { ActivityFormData } from '~/types/activity'
import { useMemo } from 'react'

interface ActivityFormProps {
  initialData?: Partial<ActivityFormData>
  diets: { id: number; name: string }[]
  challenges: { id: number; name: string }[]
  onSubmit: (data: ActivityFormData) => void
}

export default function ActivityForm({
  initialData = {},
  diets,
  challenges,
  onSubmit,
}: ActivityFormProps) {
  const { data, setData, post, processing, errors } = useForm<ActivityFormData>({
    category: initialData.category || 'food',
    details: initialData.details || '',
    meta: initialData.meta || '',
    dietId: initialData.dietId || null,
    challengeId: initialData.challengeId || null,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(data)
  }

  const isFood = data.category === 'food'
  const isWorkout = data.category === 'workout'

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Category is constant */}
      <div>
        <label className="block font-medium">Category</label>
        <select
          value={data.category}
          onChange={(e) => setData('category', e.target.value as 'food' | 'workout')}
          className="w-full bg-gray-100 rounded-lg px-3 py-2"
        >
          <option value="food">Food</option>
          <option value="workout">Workout</option>
        </select>
        {errors.category && <div className="text-red-500">{errors.category}</div>}
      </div>

      {/* Conditionally render based on category */}
      {isFood && (
        <div className="space-y-2">
          <div>
            <label className="block font-medium">Diet</label>
            <select
              value={data.dietId || ''}
              onChange={(e) => setData('dietId', e.target.value ? Number(e.target.value) : null)}
              className="w-full bg-gray-100 rounded-lg px-3 py-2"
            >
              <option value="">Select a diet</option>
              {diets.map((diet) => (
                <option key={diet.id} value={diet.id}>
                  {diet.name}
                </option>
              ))}
            </select>
            {errors.dietId && <div className="text-red-500">{errors.dietId}</div>}
          </div>
          <div className="text-sm text-gray-600">
            Haven’t scheduled a diet today?
            <Link href="/diets" className="text-gray-600  ml-1">
              Add one here
            </Link>
          </div>
        </div>
      )}

      {isWorkout && (
        <div className="">
          <div>
            <label className="block font-medium">workout</label>
            <select
              value={data.challengeId || ''}
              onChange={(e) =>
                setData('challengeId', e.target.value ? Number(e.target.value) : null)
              }
              className="w-full bg-gray-100 rounded-lg px-3 py-2"
            >
              <option value="">Select a workout</option>
              {challenges.map((challenge) => (
                <option key={challenge.id} value={challenge.id}>
                  {challenge.name}
                </option>
              ))}
            </select>
            {errors.challengeId && <div className="text-red-500">{errors.challengeId}</div>}
          </div>
          <div className="text-sm text-gray-600">
            Haven’t scheduled a workout?
            <Link href="/challenges" className="text-gray-600 underline ml-1">
              Add one here
            </Link>
          </div>
        </div>
      )}
      {/* Details is constant */}
      <div>
        <label className="block font-medium">Details</label>
        <textarea
          value={data.details}
          onChange={(e) => setData('details', e.target.value)}
          className="w-full bg-gray-100 rounded-lg px-3 py-2"
        />
        {errors.details && <div className="text-red-500">{errors.details}</div>}
      </div>

      <button
        type="submit"
        disabled={processing}
        className="text-white bg-gray-800 hover:bg-gray-900 px-3 mt-4 py-2 w-fit rounded"
      >
        Save
      </button>
    </form>
  )
}
