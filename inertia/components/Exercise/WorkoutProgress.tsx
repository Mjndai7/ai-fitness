/* eslint-disable unicorn/filename-case */
import { Activity } from 'lucide-react'

export default function WorkoutProgress() {
  return (
    <div className="h-full flex flex-col justify-center items-center text-white p-6 ">
      <Activity className="w-12 h-12 mb-4" />
      <h2 className="text-2xl font-bold mb-2">Workout Progress</h2>
      <div className="text-4xl font-bold mb-2">3/5</div>
      <p className="text-sm">Workouts This Week</p>
    </div>
  )
}
