/* eslint-disable unicorn/filename-case */
import { Card, CardContent } from '~/components/ui/card'
import { LineChart, Line, ResponsiveContainer } from 'recharts'
import { Dumbbell, Flame, Footprints } from 'lucide-react'

const data = [
  { value: 40 },
  { value: 30 },
  { value: 20 },
  { value: 27 },
  { value: 18 },
  { value: 23 },
  { value: 34 },
]

const cardData = [
  {
    title: 'Workout',
    value: '4 hrs',
    icon: Dumbbell,
    gradient: 'bg-gradient-to-br from-blue-400 to-blue-600',
    chartColor: '#ffffff',
  },
  {
    title: 'Calories',
    value: '1800 kcal',
    icon: Flame,
    gradient: 'bg-gradient-to-br from-orange-400 to-orange-600',
    chartColor: '#ffffff',
  },
  {
    title: 'Steps',
    value: '2,500 steps',
    icon: Footprints,
    gradient: 'bg-gradient-to-br from-purple-400 to-purple-600',
    chartColor: '#ffffff',
  },
]

export function DailyActivityCards() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {cardData.map((card, index) => (
        <Card key={index} className={`${card.gradient} text-white overflow-hidden`}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between h-auto">
              <div className="">
                <h3 className="text-xlg font-semibold">{card.title}</h3>
                <p className="text-3xl font-bold mt-2">{card.value}</p>
              </div>
              <card.icon style={{ width: '50px', height: '50px' }} />
            </div>

            <div className="h-[70px] mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <Line
                    type="natural"
                    dataKey="value"
                    stroke={card.chartColor}
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
