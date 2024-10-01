/* eslint-disable unicorn/filename-case */
import { Droplets } from 'lucide-react'
import { CardTitle, CardDescription, CardHeader, Card, CardContent } from '~/components/ui/card'

export function WaterIntake({ waterIntake, waterGoal }) {
  return (
    <Card className="w-full bg-gradient-to-br from-purple-400 to-purple-600 ">
      <CardHeader>
        <CardTitle className="text-3xl font-bold flex items-center justify-center text-center text-white">
          Water Intake
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center space-x-2 ">
          {[...Array(waterGoal)].map((_, i) => (
            <Droplets
              key={i}
              className={` ${i < waterIntake ? 'text-white' : 'text-gray-600'}`}
              style={{ width: '40px', height: '40px' }}
            />
          ))}
        </div>
        <CardDescription className=" text-2xl font-bold flex items-center justify-center text-center text-white mt-2">
          {waterIntake} / {waterGoal} glasses
        </CardDescription>
      </CardContent>
    </Card>
  )
}
