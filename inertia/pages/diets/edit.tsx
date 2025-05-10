import React from 'react'
import { router, usePage } from '@inertiajs/react'
import { Diet } from '~/types/diet'
import DietForm from '~/components/diets/dietform'
import AuthLayout from '~/layouts/auth'

interface PageProps {
  diet: Diet
}

const EditDiet: React.FC = () => {
  const { diet, errors } = usePage<PageProps>().props

  const handleSubmit = (data: any) => {
    router.patch(`/diets/${diet.id}`, data)
  }

  return (
    <AuthLayout>
      <div className="bg-white h-auto">
        <h1 className="px-4 pt-4 text-2xl">Edit Diet</h1>
        <DietForm initialValues={diet} onSubmit={handleSubmit} errors={errors} />
      </div>
    </AuthLayout>
  )
}

export default EditDiet
