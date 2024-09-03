import { useEffect, useState } from 'react'
import Articles from '~/components/diets/Articles'
import DietMealOfTheDay from '~/components/diets/DietMealOfTheDay'
import DietTypes from '~/components/diets/DietTypes'
import MealScheduler from '~/components/diets/MealScheduler'
import RightSidebar from '~/components/sections/RightSidebar'
import AuthLayout from '~/layouts/auth'

export default function weight() {
  const [currentDate, setCurrentDate] = useState('')

  useEffect(() => {
    const date = new Date()
    const options = { day: 'numeric', month: 'long' }
    const formattedDate = date.toLocaleDateString(undefined, options)
    setCurrentDate(formattedDate)
  }, [])

  return (
    <AuthLayout>
      <section className="h-screen w-full flex flex-col gap-5 p-4">
        <div className="grid h-full w-full grid-cols-4 grid-rows-3 gap-6 item-center"></div>

        <RightSidebar />
      </section>
    </AuthLayout>
  )
}
