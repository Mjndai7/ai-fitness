// resources/js/Pages/activity/create.tsx

import { router } from '@inertiajs/react'
import ActivityForm from '~/components/ActivityForm'

import { ActivityFormData } from '~/types/activity'

interface CreateProps {
  diets: { id: number; name: string }[]
  challenges: { id: number; name: string }[]
}

export default function Create({ diets, challenges }: CreateProps) {
  const handleSubmit = (data: ActivityFormData) => {
    router.post('/activity', data)
  }

  return (
    <div className="p-4  max-w-2xl mx-auto bg-white shadow-md rounded-lg">
      <h1 className="text-xl font-bold mb-4 ">Create Activity</h1>
      <ActivityForm diets={diets} challenges={challenges} onSubmit={handleSubmit} />
    </div>
  )
}
