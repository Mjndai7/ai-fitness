import React from 'react'
import MealDashboard from '~/components/diets/diet-component'
import AuthLayout from '~/layouts/auth'

const Diet = () => {
  return (
    <AuthLayout>
      <MealDashboard />
    </AuthLayout>
  )
}

export default Diet
