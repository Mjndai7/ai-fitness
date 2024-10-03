/* eslint-disable unicorn/filename-case */
import { ActivityCards } from './main/ActivityCards'
import { FoodTable } from './main/FoodTable'
import { GoalProgress } from './main/GoalProgress'
import { HeaderCard } from './main/HeaderCard'
import { PremiumMembershipCard } from './main/PremiumMembershipCard'
import { Schedule } from './main/Schedule'
import Goals from './sections/Goals'
import Goals_2 from './sections/Goals_2'
import { Goals_3 } from './sections/Goals_3'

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

        <div className="lg:w-[200px] xl:w-[400px] ">
          <div className="space-y-8">
          <Schedule />
          <Goals percentage={80} />
          <Goals_2 percentage={60} />
          <Goals_3 percentage={40} />
          </div>
        
          <div className='md:mt-[100px]'>
          <PremiumMembershipCard />
          </div>        
        </div>
      </div>
    </div>
  )
}
