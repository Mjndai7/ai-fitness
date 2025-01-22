import { Droplets, TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { Card, CardContent } from "~/components/ui/card"
import { Progress } from "~/components/ui/progress"

interface WaterIntakeDisplayProps {
  waterIntake: number
  sufficiencyLevel: "Low" | "Moderate" | "Sufficient"
}

export default function WaterIntakeDisplay({ waterIntake, sufficiencyLevel }: WaterIntakeDisplayProps) {
  const percentageFilled = Math.min((waterIntake / 8) * 100, 100)
  const filledDroplets = Math.min(4, Math.floor(waterIntake / 2))

  const getSufficiencyColor = () => {
    switch (sufficiencyLevel) {
      case "Sufficient":
        return "text-blue-400"
      case "Moderate":
        return "text-yellow-500"
      case "Low":
        return "text-red-500"
      default:
        return "text-gray-500"
    }
  }

  const getTrendIcon = () => {
    if (waterIntake >= 8) return { icon: TrendingUp, color: 'text-green-500' }
    if (waterIntake >= 6) return { icon: Minus, color: 'text-yellow-500' }
    return { icon: TrendingDown, color: 'text-red-500' }
  }

  const trend = getTrendIcon()
  const TrendIcon = trend.icon

  return (
    <Card className="w-full border-0 mx-auto">
      <CardContent className='pt-4'>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-gray-700 mr-2">{waterIntake} cups</span>
              <TrendIcon className={`h-5 w-5 ${trend.color}`} />
            </div>
            <div className="flex">
              {[...Array(4)].map((_, i) => (
                <Droplets
                  key={i}
                  className={`h-6 w-6 ${
                    i < filledDroplets ? "fill-blue-500 text-blue-500" : "fill-gray-200 text-gray-200"
                  }`}
                />
              ))}
            </div>
          </div>
          <Progress value={percentageFilled} className="w-full h-2 bg-gray-300 mt-4" />
          <p className={`text-sm font-medium ${getSufficiencyColor()}`}>
            Water intake level: {sufficiencyLevel}
          </p>
          <p className="text-sm text-gray-500">
            {waterIntake >= 8
              ? "Great job! You've met your daily water intake goal."
              : `You need ${8 - waterIntake} more cup${8 - waterIntake !== 1 ? "s" : ""} to reach your daily goal.`}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

