import React from 'react'
import { router, usePage } from '@inertiajs/react'
import DietForm from '~/components/diets/dietform'
import AuthLayout from '~/layouts/auth'

const CreateDiet: React.FC = () => {
  const { errors } = usePage().props

  const handleSubmit = (data: any) => {
    router.post('/diets', data)
  }

  return (
    <AuthLayout>
      <div>
        <h1>Create Diet</h1>
        <DietForm onSubmit={handleSubmit} errors={errors} />
      </div>
    </AuthLayout>
  )
}

export default CreateDiet
