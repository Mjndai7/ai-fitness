import React from 'react'
import { router, useForm } from '@inertiajs/react'
import type { PageProps } from '@inertiajs/inertia'
import type { Challenge } from '~/utils/types'
import ChallengeForm from '~/components/Exercise/02/challenge-form'
import AuthLayout from '~/layouts/auth'

interface EditPageProps extends PageProps {
  challenge: Challenge
}

export default function Edit({ challenge }: EditPageProps) {
  const { data, setData, put, processing, errors } = useForm({
    name: challenge.name || '',
    details: challenge.details || '',
    preferredExercise: challenge.preferredExercise || '',
    bodyPart: challenge.bodyPart || '',
    duration: String(challenge.duration || ''),
    scheduledDay: challenge.scheduledDay || '',
    scheduledTime: challenge.scheduledTime || '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    router.patch(`/challenges/${challenge.id}`, data)
  }

  return (
    <AuthLayout>
      <div className="p-6 max-w-xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Edit Challenge</h1>
        <ChallengeForm
          data={data}
          setData={setData}
          processing={processing}
          onSubmit={handleSubmit}
          submitLabel="Update"
          errors={errors}
        />
      </div>
    </AuthLayout>
  )
}
