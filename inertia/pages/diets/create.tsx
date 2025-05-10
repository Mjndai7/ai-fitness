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
      <div className="max-w-4xl mx-auto  py-10">
        <div className="mb-6 mx-4">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Schedule your Meal</h1>
          <p className="text-gray-600">Fill in the details below to add a new diet entry.</p>
        </div>

        <div className="bg-white rounded-lg ">
          <DietForm onSubmit={handleSubmit} errors={errors} />
        </div>
      </div>
    </AuthLayout>
  )
}

export default CreateDiet
