/* eslint-disable unicorn/filename-case */
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'

export function RecentWorkouts() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Workouts</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          <li className="flex justify-between">
            <span>Full Body Strength</span>
            <span className="text-sm text-muted-foreground">2 days ago</span>
          </li>
          <li className="flex justify-between">
            <span>HIIT Cardio</span>
            <span className="text-sm text-muted-foreground">4 days ago</span>
          </li>
          <li className="flex justify-between">
            <span>Yoga Flow</span>
            <span className="text-sm text-muted-foreground">1 week ago</span>
          </li>
        </ul>
      </CardContent>
    </Card>
  )
}
