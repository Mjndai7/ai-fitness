import React, { useState } from 'react'
import { router } from '@inertiajs/react'
import GoalForm from './GoalForm'
import AuthLayout from '~/layouts/auth'
import { FiArrowLeft } from 'react-icons/fi'

interface EditProps {
  goal: any
  errors: any
}

export default function Edit({ goal, errors }: EditProps) {
  const [formData, setFormData] = useState({
    name: goal.name || '',
    description: goal.description || '',
    // Add other fields as needed
  })

  const updateFormData = (key: string, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = (data: any) => {
    router.patch(`/goals/${goal.id}`, data)
  }

  return (
    <AuthLayout>
      <div className="bg-white">
        <div className="px-4 py-2 border-b border-gray-200 flex w-full  items-center">
          <button
            onClick={() => router.get('/goals')}
            className="text-gray-700 hover:text-gray-900"
          >
            <FiArrowLeft className="inline-block mr-4" />
          </button>
          <h1 className="text-lg font-semibold pt-2 ">Edit Goal</h1>
        </div>
        <GoalForm
          formData={formData}
          setFormData={updateFormData}
          onSubmit={handleSubmit}
          errors={errors}
        />
      </div>
    </AuthLayout>
  )
}
