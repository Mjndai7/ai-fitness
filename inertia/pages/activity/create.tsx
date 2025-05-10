// resources/js/Pages/activity/create.tsx

import { router } from '@inertiajs/react'
import ActivityForm from '~/components/ActivityForm'
import AuthLayout from '~/layouts/auth'

import { ActivityFormData } from '~/types/activity'

interface CreateProps {
  diets: { id: number; name: string }[]
  challenges: { id: number; name: string }[]
}

export default function Create({ diets, challenges }: CreateProps) {
  const handleSubmit = (data: ActivityFormData) => {
    router.post('/activity', { ...data })
  }

  return (
    <AuthLayout>
      <div className="bg-white h-screen flex flex-col min-h-screen bg-gray-100">
        <div className="max-w-4xl mx-auto py-4">
          <div className="mb-6 mx-4">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Create Activity</h1>
            <p className="text-gray-600">Fill in the details below to add a new activity entry.</p>
            <div className=" max-w-2xl mx-auto bg-white  rounded-lg">
              <ActivityForm diets={diets} challenges={challenges} onSubmit={handleSubmit} />
            </div>
          </div>
        </div>
      </div>
    </AuthLayout>
  )
}
