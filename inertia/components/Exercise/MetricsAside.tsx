/* eslint-disable unicorn/filename-case */
import { Activity, Flame, Heart, Droplet } from 'lucide-react'
import { Card, CardContent } from '../ui/card'

type Metric = {
  icon: React.ReactNode
  label: string
  value: string
  change: string
  trend: 'up' | 'down'
}

const metrics: Metric[] = [
  {
    icon: <Activity className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />,
    label: 'Daily Steps',
    value: '8,946',
    change: '+12%',
    trend: 'up',
  },
  {
    icon: <Flame className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />,
    label: 'Calories Burned',
    value: '756',
    change: '+5%',
    trend: 'up',
  },
  {
    icon: <Heart className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />,
    label: 'Avg. Heart Rate',
    value: '72 bpm',
    change: '-3 bpm',
    trend: 'down',
  },
  {
    icon: <Droplet className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />,
    label: 'Water Intake',
    value: '2.3 L',
    change: '+0.5 L',
    trend: 'up',
  },
]

export default function MetricsAside() {
  return (
    <div className="bg-invincible  max-w-[330px] rounded-xl  w-full pb-4 h-auto">
      <div className="grid  lg: ">
        {metrics.map((metric, index) => (
          <Card key={index} className="overflow-hidden border-none mb-2 rounded-xl duration-300 ">
            <CardContent className="p-4 border-1 border-gray-100">
              <div className="flex items-center space-x-4 ">
                <div className={`p-2 rounded-full ${getTrendColor(metric.trend, true)}`}>
                  {metric.icon}
                </div>
                <div className="flex-grow">
                  <p className="text-[16px] md:text-xl lg:text-2xl md:text-base font-medium text-gray-500">
                    {metric.label}
                  </p>
                  <div className="flex items-baseline space-x-2">
                    <p className="text-base sm:text-lg md:text-xl font-bold text-gray-800">
                      {metric.value}
                    </p>
                    <span
                      className={`text-xs sm:text-sm font-medium ${getTrendColor(metric.trend)}`}
                    >
                      {metric.change}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

function getTrendColor(trend: 'up' | 'down', isBackground = false) {
  if (isBackground) {
    return trend === 'up' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
  }
  return trend === 'up' ? 'text-green-600' : 'text-red-600'
}
