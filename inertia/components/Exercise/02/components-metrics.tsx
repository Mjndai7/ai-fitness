/* eslint-disable unicorn/filename-case */
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'
import { Separator } from '~/components/ui/separator'
import { Heart, Flame, Droplets, Dumbbell } from 'lucide-react'

export function Metrics() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Metrics</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center">
            <Heart className="mr-2 h-4 w-4 text-primary" />
            <div className="space-y-1">
              <p className="text-sm font-medium leading-none">Heart Rate</p>
              <p className="text-sm text-muted-foreground">72 bpm</p>
            </div>
          </div>
          <Separator />
          <div className="flex items-center">
            <Flame className="mr-2 h-4 w-4 text-primary" />
            <div className="space-y-1">
              <p className="text-sm font-medium leading-none">Calories Burned</p>
              <p className="text-sm text-muted-foreground">1,200 kcal</p>
            </div>
          </div>
          <Separator />
          <div className="flex items-center">
            <Droplets className="mr-2 h-4 w-4 text-primary" />
            <div className="space-y-1">
              <p className="text-sm font-medium leading-none">Hydration</p>
              <p className="text-sm text-muted-foreground">2.5 L</p>
            </div>
          </div>
          <Separator />
          <div className="flex items-center">
            <Dumbbell className="mr-2 h-4 w-4 text-primary" />
            <div className="space-y-1">
              <p className="text-sm font-medium leading-none">Strength Training</p>
              <p className="text-sm text-muted-foreground">45 min</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
