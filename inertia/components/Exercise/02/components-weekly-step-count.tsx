"use client"

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "~/components/ui/card"
import { BarChart, Bar, XAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ArrowUpIcon, ArrowDownIcon, MinusIcon } from "lucide-react"

const weeklyStepData = [
  { date: "Mon", steps: 8234 },
  { date: "Tue", steps: 7891 },
  { date: "Wed", steps: 9345 },
  { date: "Thu", steps: 8765 },
  { date: "Fri", steps: 10234 },
  { date: "Sat", steps: 7654 },
  { date: "Sun", steps: 9012 },
]

const totalSteps = weeklyStepData.reduce((sum, day) => sum + day.steps, 0)
const averageSteps = Math.round(totalSteps / 7)
const lastWeekSteps = 58000 // Example value for comparison

const getProgressStatus = (current: number, previous: number) => {
  const difference = current - previous
  const percentChange = (difference / previous) * 100

  if (percentChange > 5) return "up"
  if (percentChange < -5) return "down"
  return "stale"
}

const progressStatus = getProgressStatus(totalSteps, lastWeekSteps)

const statusMessages = {
  up: "You're crushing it! Keep up the great work!",
  down: "A bit less active this week. Let's aim higher next time!",
  stale: "Consistent performance. Can you push it a bit more?",
}

const statusIcons = {
  up: <ArrowUpIcon className="text-green-500" />,
  down: <ArrowDownIcon className="text-red-500" />,
  stale: <MinusIcon className="text-yellow-500" />,
}

export default function WeeklyStepCount() {
  return (
    <Card className="w-full max-w-5xl mx-auto">
      <CardHeader>
        <CardTitle className=" p-2 bg-gray-200 text-2xl font-bold text-gray-500 rounded-xl">Weekly Step Count</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={weeklyStepData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00BFFF" stopOpacity={1} />
                <stop offset="100%" stopColor="#00FFFF" stopOpacity={1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted-foreground) / 0.3)" />
            <XAxis 
              dataKey="date" 
              stroke="hsl(var(--foreground))" 
              tickLine={false}
              axisLine={false}
              dy={10}
            />
            <Bar 
              dataKey="steps" 
              fill="url(#barGradient)" 
              radius={[4, 4, 0, 0]}
              maxBarSize={50}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-2">
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold">{totalSteps.toLocaleString()} steps</span>
          {statusIcons[progressStatus]}
        </div>
        <p className="text-sm text-muted-foreground">
          You've walked a total of {totalSteps.toLocaleString()} steps this week, averaging {averageSteps.toLocaleString()} steps per day.
        </p>
        <p className="text-sm font-medium">{statusMessages[progressStatus]}</p>
      </CardFooter>
    </Card>
  )
}