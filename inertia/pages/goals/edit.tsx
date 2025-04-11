// resources/js/Pages/Goals/Edit.jsx
import React from 'react'
import GoalForm from './GoalForm'

interface EditProps {
  goal: any // Replace 'any' with the appropriate type for 'goal'
  errors: any // Replace 'any' with the appropriate type for 'errors'
  formData: any // Replace 'any' with the appropriate type for 'formData'
}

export default function Edit({ goal, errors, formData }: EditProps) {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Edit Goal</h1>
      <GoalForm goal={goal} errors={errors} formData={formData} />
    </div>
  )
}
