import type React from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '~/components/ui/card'
import { Progress } from '~/components/ui/progress'

interface NutritionCardProps {
  title: string
  value: number
  target: number
  unit: string
  icon: React.ReactNode
  color: string
}

const NutritionCard: React.FC<NutritionCardProps> = ({
  title,
  value,
  target,
  unit,
  icon,
  color,
}) => {
  const percentage = target > 0 ? Math.min(Math.round((value / target) * 100), 100) : 0

  return (
    <Card>
      <CardHeader className={`bg-${color}-50 pb-2`}>
        <CardTitle className="text-lg flex items-center gap-2">
          <span className={`bg-${color}-100 p-1 rounded-full`}>{icon}</span>
          {title}
        </CardTitle>
        <CardDescription>Daily tracking</CardDescription>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-sm text-gray-500">Progress</span>
            <span className="text-sm font-medium">{percentage}%</span>
          </div>
          <Progress
            value={percentage}
            className={`h-2 bg-gray-100`}
            indicatorClassName={`bg-${color}-500`}
          />
          <div className="flex justify-between mt-2">
            <div>
              <p className="text-sm text-gray-500">Current</p>
              <p className="text-lg font-semibold">
                {value} {unit}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Target</p>
              <p className="text-lg font-semibold">
                {target} {unit}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default NutritionCard
