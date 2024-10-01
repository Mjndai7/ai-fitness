/* eslint-disable unicorn/filename-case */
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '~/components/ui/card'
import { BarChart, Bar, XAxis, CartesianGrid, ResponsiveContainer } from 'recharts'

const weeklyStepData = [
  { date: 'Mon', steps: 8234 },
  { date: 'Tue', steps: 7891 },
  { date: 'Wed', steps: 9345 },
  { date: 'Thu', steps: 8765 },
  { date: 'Fri', steps: 10234 },
  { date: 'Sat', steps: 7654 },
  { date: 'Sun', steps: 9012 },
]

export function WeeklyStepCount() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Step Count</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={weeklyStepData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <Bar dataKey="steps" fill="hsl(var(--primary))" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
      <CardFooter>
        <CardDescription>
          You've walked a total of 61,135 steps this week. Great job!
        </CardDescription>
      </CardFooter>
    </Card>
  )
}
