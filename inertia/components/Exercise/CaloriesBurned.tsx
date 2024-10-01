/* eslint-disable unicorn/filename-case */
import { Flame } from 'lucide-react'

export default function CaloriesBurned() {
  return (
    <div className="h-full flex flex-col justify-center items-center text-white p-6 rounded-xl">
      <Flame className="w-12 h-12 mb-4" />
      <h2 className="text-2xl font-bold mb-2">Calories Burned</h2>
      <div className="text-4xl font-bold mb-2">350</div>
      <p className="text-sm">Today's Goal: 500</p>
    </div>
  )
}
