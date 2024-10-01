/* eslint-disable unicorn/filename-case */
import { Dumbbell, Flame, Footprints } from 'lucide-react'
import { Area, AreaChart, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'

const areaChartData1 = [
  { name: 'Jan', value: 800 },
  { name: 'Feb', value: 10 },
  { name: 'Mar', value: 500 },
  { name: 'Apr', value: 78 },
  { name: 'May', value: 589 },
  { name: 'Jun', value: 939 },
  { name: 'Jul', value: 1049 },
]
const areaChartData2 = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 500 },
  { name: 'Apr', value: 278 },
  { name: 'May', value: 989 },
  { name: 'Jun', value: 239 },
  { name: 'Jul', value: 349 },
]
const areaChartData3 = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 200 },
  { name: 'Apr', value: 278 },
  { name: 'May', value: 189 },
  { name: 'Jun', value: 239 },
  { name: 'Jul', value: 349 },
]

export function ActivityCards() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <ActivityCard
        title="Workout"
        value="4 hrs"
        icon={<Dumbbell className="h-12 w-12 absolute right-4 top-4 opacity-20" />}
        chartData={areaChartData1}
        className="bg-gradient-to-br from-cyan-400 to-blue-500 text-white"
      />
      <ActivityCard
        title="Calories"
        value="1800 kcal"
        icon={<Flame className="h-12 w-12 absolute right-4 top-4 opacity-20" />}
        chartData={areaChartData2}
        className="bg-gradient-to-br from-orange-400 to-red-500 text-white"
      />
      <ActivityCard
        title="Steps"
        value="2,500 steps"
        icon={<Footprints className="h-12 w-12 absolute right-4 top-4 opacity-20" />}
        chartData={areaChartData3}
        className="bg-gradient-to-br from-purple-400 to-indigo-500 text-white"
      />
    </div>
  )
}

function ActivityCard({ title, value, icon, chartData, className }) {
  return (
    <Card className={`${className} overflow-hidden`}>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold mb-2">{value}</div>
        {icon}
        <div className="h-[100px] mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <Area type="monotone" dataKey="value" stroke="#fff" fill="rgba(255,255,255,0.2)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
