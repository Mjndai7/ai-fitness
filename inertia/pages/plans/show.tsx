import React, { useState } from 'react'
import { router } from '@inertiajs/react'
import { Plan } from './types'
import AuthLayout from '~/layouts/auth'

interface Props {
  plan: Plan
}

const ShowPlan = ({ plan }: Props) => {
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0])

  const handleAnalyze = () => {
    if (plan.type === 'meal') {
      router.get('/plans/analyze-meal-logs', { date })
    } else if (plan.type === 'exercise') {
      router.get('/plans/analyze-exercise-logs', { date })
    }
  }

  return (
    <AuthLayout>
      <div className="p-6 max-w-2xl ">
        <h1 className="text-2xl font-bold mb-6">Plan Details</h1>

        <div className="space-y-4">
          <div>
            <span className="font-semibold">Plan Type:</span> {plan.type}
          </div>

          {plan.type === 'meal' && (
            <>
              {plan.diet && (
                <div>
                  <span className="font-semibold">Diet:</span> {plan.diet.name}
                </div>
              )}
              {plan.goal && (
                <div>
                  <span className="font-semibold">Goal:</span> {plan.goal.name}
                </div>
              )}
            </>
          )}

          {plan.type === 'exercise' && (
            <>
              {plan.challenge && (
                <div>
                  <span className="font-semibold">Challenge:</span> {plan.challenge.name}
                </div>
              )}
              {plan.goal && (
                <div>
                  <span className="font-semibold">Goal:</span> {plan.goal.name}
                </div>
              )}
            </>
          )}

          <div>
            <span className="font-semibold">Created At:</span>{' '}
            {new Date(plan.created_at).toLocaleDateString()}
          </div>
        </div>

        <div className="mt-8 space-y-4">
          <label className="block max-w-md">
            <span className="text-gray-700">Select Date</span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 block w-full rounded border-gray-300 shadow-sm p-2"
            />
          </label>

          <button
            onClick={handleAnalyze}
            className={`px-4 py-2 rounded text-white ${
              plan.type === 'meal'
                ? 'bg-blue-600 hover:bg-blue-700'
                : 'bg-green-600 hover:bg-green-700'
            }`}
          >
            {plan.type === 'meal' ? 'Analyze Meal Logs' : 'Analyze Exercise Logs'}
          </button>
        </div>
      </div>
    </AuthLayout>
  )
}

export default ShowPlan
