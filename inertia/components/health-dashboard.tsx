/* eslint-disable unicorn/filename-case */
import { ActivityCards } from './main/ActivityCards'
import { GoalProgress } from './main/GoalProgress'
import { HeaderCard } from './main/HeaderCard'
import { PremiumMembershipCard } from './main/PremiumMembershipCard'

export default function  Dashboard() {
  return (

<div className="w-full max-w-8xl mx-auto bg-blue-0 pt-10 overflow-hidden">
  <div className="flex flex-col 2xl:flex-row gap-8">
    <div className="flex-1 space-y-8">
      <HeaderCard streakCount={0} />
      <ActivityCards />
      <GoalProgress />
      <div className="flex flex-col gap-4 md:flex-row md:gap-8 2xl:hidden">
        <div className="relative h-[300px] sm:h-[400px] w-full">
          <img
            src="/images/banner-hori.jpg"
            alt="Fitness background"
            className="rounded-lg w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-90 rounded-lg" />
          <div className="absolute inset-0 flex flex-col justify-end items-center text-white p-4 sm:p-6 text-center">
            <h1 className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-4">Transform Your Life</h1>
            <p className="text-lg sm:text-xl mb-4 sm:mb-6">Your journey to wellness starts here</p>
            <div className="text-sm sm:text-lg space-x-4">
              <span>• Nutrition Guidance</span>
              <span>• Mindfulness Exercises</span>
              <span>• Progress Tracking</span>
            </div>
          </div>
        </div>
        <div className="space-y-8 md:w-1/2 w-full">
          <PremiumMembershipCard />
        </div>
      </div>
    </div>
    <aside className="hidden 2xl:flex 2xl:flex-col 2xl:w-[400px] gap-8">
      <div className="relative h-[75vh] mb-8">
        <img
          src="/images/banner.jpg"
          alt="Fitness background"
          className="rounded-lg w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-70 rounded-lg" />
        <div className="absolute inset-0 flex flex-col justify-end items-center text-white p-4 sm:p-6 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-4">Transform Your Life</h1>
          <p className="text-lg sm:text-xl mb-4 sm:mb-6">Your journey to wellness starts here</p>
          <ul className="text-sm sm:text-lg space-y-2 flex flex-wrap justify-center gap-2 sm:gap-4">
            <li>Nutrition Guidance</li>
            <li>Mindfulness Exercises</li>
            <li>Progress Tracking</li>
          </ul>
        </div>
      </div>
      <div className="space-y-8">
        <PremiumMembershipCard />
      </div>
    </aside>
  </div>
</div>

  )
}
