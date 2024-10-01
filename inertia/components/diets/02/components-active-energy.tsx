import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '~/components/ui/card'
import { LineChart, Line, XAxis, CartesianGrid, ResponsiveContainer } from 'recharts'

const weeklyEnergyData = [
  { date: 'Mon', calories: 354 },
  { date: 'Tue', calories: 514 },
  { date: 'Wed', calories: 345 },
  { date: 'Thu', calories: 734 },
  { date: 'Fri', calories: 645 },
  { date: 'Sat', calories: 456 },
  { date: 'Sun', calories: 345 },
]

export function ActiveEnergy() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Energy</CardTitle>
        <CardDescription>Daily calorie burn over the past week</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={weeklyEnergyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <Line type="monotone" dataKey="calories" stroke="hsl(var(--primary))" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
      <CardFooter>
        <div className="flex items-baseline gap-2 text-2xl font-bold">
          3,393
          <span className="text-sm font-normal text-muted-foreground">kcal/week</span>
        </div>
      </CardFooter>
    </Card>
  )
}
