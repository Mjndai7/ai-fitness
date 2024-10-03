import React, { useEffect, useState } from 'react'

import { Salad, Fish, Beef } from 'lucide-react'
import AuthLayout from '~/layouts/auth'
import { Head } from '@inertiajs/react'
import { CalorieIntake } from '~/components/diets/02/components-calorie-intake'
import { CreateMealPlan } from '~/components/diets/02/components-create-meal-plan'
import { DailyCalorieTarget } from '~/components/diets/02/components-daily-calorie-target'
import { Macronutrients } from '~/components/diets/02/components-macronutrients'
import { NutritionalTip } from '~/components/diets/02/components-nutritional-tip'
import { RecentMeals } from '~/components/diets/02/components-recent-meals'

import { BMIScale } from '~/components/diets/02/components-bmi-scale'
import { WaterIntake } from '~/components/diets/02/components-water-intake'
import { HeaderCardDiet } from '~/components/diets/02/ActivityCardDiets'

export default function Diet(props: { user: { id: number; firstName: string } }) {
  const [meals, setMeals] = useState([])

  // Placeholder data - in a real app, this would come from a state management solution or API
  const calorieGoal = 2000
  const caloriesConsumed = 1500
  const macros = { carbs: 50, protein: 30, fats: 20 }
  const waterIntake = 6
  const waterGoal = 8
  const recentMeals = [
    { name: 'Grilled Chicken Salad', calories: 350, icon: Salad },
    { name: 'Salmon with Quinoa', calories: 420, icon: Fish },
    { name: 'Beef Stir Fry', calories: 380, icon: Beef },
  ]
  const bmi = 22.5
  const bmiCategory = 'Normal weight'
  const [currentDate, setCurrentDate] = useState('')

  useEffect(() => {
    const date = new Date()
    const options = { day: 'numeric', month: 'long' }
    const formattedDate = date.toLocaleDateString(undefined, options)
    setCurrentDate(formattedDate)
  }, [])

  return (
    <AuthLayout>
      <Head title="diet" />

      <section className=" w-full h-screen ">
        <div className="pl-6 mb-4 lg:mb-0">
          <h1 className="text-3xl font-semibold">
            🍽️ Welcome to Your Diet Dashboard, {props.user.firstName}!
          </h1>
          <p className="text-lg">Today is {currentDate}</p>
        </div>

        <div className="p-4 space-y-4 lg:flex lg:space-x-4 lg:space-y-0">
          <main className="lg:flex-grow space-y-4">
            <HeaderCardDiet />
            <div className="w-full flex col gap-4">
              <DailyCalorieTarget calorieGoal={calorieGoal} />
              <CalorieIntake caloriesConsumed={caloriesConsumed} calorieGoal={calorieGoal} />

              <WaterIntake waterIntake={waterIntake} waterGoal={waterGoal} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Macronutrients macros={macros} />
              <CreateMealPlan meals={meals} setMeals={setMeals} />
            </div>

            
          </main>

          <aside className="lg:w-1/4 space-y-4">
            <BMIScale bmi={bmi} bmiCategory={bmiCategory} />
            <RecentMeals recentMeals={recentMeals} />
            <NutritionalTip />
          </aside>
        </div>
      </section>
    </AuthLayout>
  )
}
