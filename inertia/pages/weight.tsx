import { Head } from '@inertiajs/react'
import { useState, useEffect } from 'react'
import { DailyActivityCards } from '~/components/Exercise/02/components-daily-activity-cards'
import { FitnessGoals } from '~/components/Exercise/02/components-fitness-goals'

import { WeeklySummary } from '~/components/Exercise/02/components-weekly-summary'
import ExerciseSchedule from '~/components/Exercise/ExerciseSchedule'
import MetricsAside from '~/components/Exercise/MetricsAside'
import AuthLayout from '~/layouts/auth'
import Activity from './activity'
import WeeklyStepCount from '~/components/Exercise/02/components-weekly-step-count'


export default function Exercise({ user }: { user: { id: number; firstName: string } }) {
  const [currentDate, setCurrentDate] = useState('')

  useEffect(() => {
    const date = new Date()
    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long' }
    const formattedDate = date.toLocaleDateString(undefined, options)
    setCurrentDate(formattedDate)
  }, [])

  return (
    <AuthLayout>
      <Head title="Exercise" />

      <main className="  ">
        <header className="mb-6 lg:mb-8">
          <div className="space-y-2">
            <h1 className="text-2xl lg:text-3xl font-semibold ">
              💪 Welcome to Your Exercise Dashboard, {user.firstName}!
            </h1>
            <p className="text-base lg:text-lg text-white">Today is {currentDate}</p>
          </div>
        </header>

        <div className="flex flex-col gap-6">
          <div className="w-full  mx-auto p-4">
            <div className="max-w-8xl mx-auto flex flex-col lg:flex-row gap-8">
              <div className=" w-full max-w-8xl ">
                <div className="mb-4">
                  <DailyActivityCards />
                </div>
                <div className="md:flex col gap-4 md:mb-4">
                  <FitnessGoals />
                  <div className="w-full  ">
                    <ExerciseSchedule />
                  </div>
                </div>
                <div className="lg:col-span-3 space-y-6">
                 <WeeklyStepCount />
                </div>
              </div>
              <div className="lg:w-[200px] xl:w-[450px] lg:col-span-1 space-y-6">
                <MetricsAside />
                <WeeklySummary />
              </div>
            </div>
          </div>
        </div>
      </main>
    </AuthLayout>
  )
}
