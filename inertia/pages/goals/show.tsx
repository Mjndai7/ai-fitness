// resources/js/Pages/Goals/Show.jsx
import React from 'react'
import { Link } from '@inertiajs/react'
import AuthLayout from '~/layouts/auth'

interface Goal {
  id: number
  category: string
  primaryFocus: string
  targetCaloricIntake: number
  timeframeDays: number
}

export default function Show({ goal }: { goal: Goal }) {
  return (
    <AuthLayout>
      <div>
        <h1 className="text-2xl font-bold mb-4">Goal Details</h1>
        <p>
          <strong>Category:</strong> {goal.category}
        </p>
        <p>
          <strong>Primary Focus:</strong> {goal.primaryFocus}
        </p>
        <p>
          <strong>Target Calories:</strong> {goal.targetCaloricIntake}
        </p>
        <p>
          <strong>Timeframe:</strong> {goal.timeframeDays} days
        </p>

        <Link href={`/goals/${goal.id}/edit`} className="text-yellow-500 mr-4">
          Edit
        </Link>
        <Link href="/goals" className="text-blue-500">
          ← Back to list
        </Link>
      </div>
    </AuthLayout>
  )
}
