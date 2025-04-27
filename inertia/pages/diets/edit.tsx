import React from 'react'
import { router, usePage } from '@inertiajs/react'
import { Diet } from '~/types/diet'
import DietForm from '~/components/diets/dietform'

interface PageProps {
  diet: Diet
}

const EditDiet: React.FC = () => {
  const { diet, errors } = usePage<PageProps>().props

  const handleSubmit = (data: any) => {
    router.put(`/diets/${diet.id}`, data)
  }

  return (
    <div>
      <h1>Edit Diet</h1>
      <DietForm initialValues={diet} onSubmit={handleSubmit} errors={errors} />
    </div>
  )
}

export default EditDiet
