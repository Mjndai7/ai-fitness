import React from 'react'
import { useForm } from '@inertiajs/react'
import ChallengeForm from '~/components/Exercise/02/challenge-form'
import AuthLayout from '~/layouts/auth'

export default function Create() {
  const { data, setData, post, processing, errors } = useForm({
    name: '',
    details: '',
    preferredExercise: '',
    bodyPart: '',
    duration: '',
    scheduledDay: '',
    scheduledTime: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    post('/challenges')
  }

  return (
    <AuthLayout>
      <div className="p-6 max-w-xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Create Challenge</h1>
        <ChallengeForm
          data={data}
          setData={setData}
          processing={processing}
          onSubmit={handleSubmit}
          submitLabel="Create"
          errors={errors}
        />
      </div>
    </AuthLayout>
  )
}
