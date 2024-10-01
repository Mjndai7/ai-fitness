/* eslint-disable unicorn/filename-case */
import { ActivityCards } from './main/ActivityCards'
import { FoodTable } from './main/FoodTable'
import { GoalProgress } from './main/GoalProgress'
import { HeaderCard } from './main/HeaderCard'
import { PremiumMembershipCard } from './main/PremiumMembershipCard'
import { Schedule } from './main/Schedule'
import Goals from './sections/Goals'

export default function Dashboard() {
  return (
    <div className="w-full p-4 pt-0 bg-gray-50 min-h-screen">
      <div className="max-w-8xl mx-auto flex flex-col lg:flex-row gap-8">
        <div className="flex-1 space-y-8">
          <HeaderCard />
          <ActivityCards />
          <GoalProgress />
          <FoodTable />
        </div>

        <div className="lg:w-[350px] xl:w-[400px] space-y-8">
          <Schedule />
          <Goals percentage={80} />
          <PremiumMembershipCard />
        </div>
      </div>
    </div>
  )
}
