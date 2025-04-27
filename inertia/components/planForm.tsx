import React from 'react'
import { useForm } from '@inertiajs/react'
import PlanFields from './PlanFields'

import TextAreaField from './fields/TextAreaField'
import { PlanFormData } from '~/pages/plans/types'
import HealthIssuesSection from './fields/HealthIssuesSection'

interface PlanFormProps {
  initialValues?: Partial<PlanFormData>
  onSubmit: (data: PlanFormData) => void
  profiles: { id: number; name: string }[]
  diets: { id: number; name: string }[]
  allergies: { id: number; name: string }[]
  goals: { id: number; name: string }[]
  challenges: { id: number; name: string }[]
  mealLogs: { id: number; name: string }[]
  exerciseLogs: { id: number; name: string }[]
  users: { id: number; name: string }[]
}

const PlanForm: React.FC<PlanFormProps> = ({
  initialValues = {},
  onSubmit,
  profiles,
  diets,
  allergies,
  goals,
  challenges,
  mealLogs,
  exerciseLogs,
  users,
}) => {
  const form = useForm<PlanFormData>({
    userId: initialValues.userId || 0,
    profileId: initialValues.profileId || 0,
    type: initialValues.type || 'meal',
    name: initialValues.name || '',
    details: initialValues.details || '',
    duration: initialValues.duration || 0,
    hasHealthIssues: initialValues.hasHealthIssues || false,
    healthIssuesDetails: initialValues.healthIssuesDetails || '',
    dietId: initialValues.dietId || 0,
    allergyId: initialValues.allergyId || 0,
    goalId: initialValues.goalId || 0,
    challengeId: initialValues.challengeId || 0,
    mealLogId: initialValues.mealLogId || 0,
    exerciseLogId: initialValues.exerciseLogId || 0,
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type, checked } = e.target
    form.setData(name as keyof PlanFormData, type === 'checkbox' ? checked : Number(value) || value)
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit(form.data)
      }}
      className="space-y-6 max-w-4xl mx-auto p-6 bg-white rounded-lg shadow"
    >
      <PlanFields
        data={form.data}
        onChange={handleChange}
        users={users}
        profiles={profiles}
        diets={diets}
        allergies={allergies}
        goals={goals}
        challenges={challenges}
        mealLogs={mealLogs}
        exerciseLogs={exerciseLogs}
      />

      <HealthIssuesSection
        hasHealthIssues={form.data.hasHealthIssues}
        healthIssuesDetails={form.data.healthIssuesDetails}
        onChange={handleChange}
      />

      <TextAreaField
        label="Details"
        name="details"
        value={form.data.details}
        onChange={handleChange}
      />
      <button
        type="submit"
        className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 mt-2"
      >
        Submit
      </button>
    </form>
  )
}

export default PlanForm
