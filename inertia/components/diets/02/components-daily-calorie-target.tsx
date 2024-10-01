/* eslint-disable unicorn/filename-case */
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'
import { Target } from 'lucide-react'

export function DailyCalorieTarget({ calorieGoal }) {
  return (
    <Card className="w-full bg-gradient-to-br from-cyan-400 to-blue-500 text-white">
      <CardHeader>
        <CardTitle className="text-3xl font-bold flex items-center justify-center text-center text-white">
          Daily Calorie Target
        </CardTitle>
      </CardHeader>
      <CardContent className="flex items-center justify-center">
        <div className=" justify-center items-center">
          <Target className=" pl-2 " style={{ width: '100px', height: '100px' }} />
          <div className="text-2xl font-bold flex items-center">{calorieGoal} kcal</div>
        </div>
      </CardContent>
    </Card>
  )
}
