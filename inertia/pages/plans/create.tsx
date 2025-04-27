// resources/js/Pages/Plans/Create.tsx
import { useForm } from '@inertiajs/react'
import React from 'react'
import AuthLayout from '~/layouts/auth'

interface CreatePlanProps {
  profiles: { id: number; name: string }[] | undefined
  diets: { id: number; name: string }[] | undefined
  allergies: { id: number; name: string }[] | undefined
  goals: { id: number; name: string }[] | undefined
  challenges: { id: number; name: string }[] | undefined
}

export default function CreatePlan({
  profiles = [],
  diets = [],
  allergies = [],
  goals = [],
  challenges = [],
}: CreatePlanProps) {
  const { data, setData, post, errors, processing } = useForm({
    type: 'meal',
    name: '',
    duration: 0,
    profileId: null,
    dietId: null,
    allergyId: null,
    goalId: null,
    challengeId: null,
    details: '',
    hasHealthIssues: false,
    healthIssuesDetails: '',
  })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    post('/plans')
  }

  return (
    <AuthLayout>
      <div className="p-4 max-w-xl mx-auto">
        <h1 className="text-xl font-bold mb-4">Create Plan</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1">Plan Type</label>
            <select
              value={data.type}
              onChange={(e) => setData('type', e.target.value)}
              className="w-full border p-2"
            >
              <option value="meal">Meal</option>
              <option value="exercise">Exercise</option>
            </select>
          </div>

          <div>
            <label className="block mb-1">Name</label>
            <input
              type="text"
              value={data.name}
              onChange={(e) => setData('name', e.target.value)}
              className="w-full border p-2"
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
          </div>

          <div>
            <label className="block mb-1">Duration (in days)</label>
            <input
              type="number"
              value={data.duration}
              onChange={(e) => setData('duration', Number(e.target.value))}
              className="w-full border p-2"
            />
          </div>

          {data.type === 'meal' && (
            <div>
              <label className="block mb-1">Diet</label>
              <select
                value={data.dietId ?? ''}
                onChange={(e) => setData('dietId', Number(e.target.value))}
                className="w-full border p-2"
              >
                <option value="">Select a diet</option>
                {diets.map((diet) => (
                  <option key={diet.id} value={diet.id}>
                    {diet.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block mb-1">Goal</label>
            <select
              value={data.goalId ?? ''}
              onChange={(e) => setData('goalId', Number(e.target.value))}
              className="w-full border p-2"
            >
              <option value="">Select a goal</option>
              {goals.map((goal) => (
                <option key={goal.id} value={goal.id}>
                  {goal.name}
                </option>
              ))}
            </select>
          </div>

          {data.type === 'exercise' && (
            <div>
              <label className="block mb-1">Challenge</label>
              <select
                value={data.challengeId ?? ''}
                onChange={(e) => setData('challengeId', Number(e.target.value))}
                className="w-full border p-2"
              >
                <option value="">Select a challenge</option>
                {challenges.map((challenge) => (
                  <option key={challenge.id} value={challenge.id}>
                    {challenge.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block mb-1">Details</label>
            <textarea
              value={data.details}
              onChange={(e) => setData('details', e.target.value)}
              className="w-full border p-2"
            />
          </div>

          <div>
            <label className="block mb-1">Has Health Issues?</label>
            <input
              type="checkbox"
              checked={data.hasHealthIssues}
              onChange={(e) => setData('hasHealthIssues', e.target.checked)}
            />
          </div>

          {data.hasHealthIssues && (
            <div>
              <label className="block mb-1">Health Issues Details</label>
              <input
                type="text"
                value={data.healthIssuesDetails}
                onChange={(e) => setData('healthIssuesDetails', e.target.value)}
                className="w-full border p-2"
              />
            </div>
          )}

          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
            disabled={processing}
          >
            Create
          </button>
        </form>
      </div>
    </AuthLayout>
  )
}
