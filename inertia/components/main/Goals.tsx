/* eslint-disable unicorn/filename-case */
import { Trophy, ChevronRight, Calendar, Activity, Dumbbell } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'

export function Goals() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-xl font-bold flex items-center">
          <Trophy className="mr-2 h-5 w-5 text-yellow-500" />
          Goals
        </CardTitle>
        <Button
          variant="ghost"
          size="sm"
          className="text-blue-500 hover:text-blue-700 flex items-center"
        >
          View All
          <ChevronRight className="ml-1 h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {[
            {
              goal: 'Running on Track',
              time: 'Saturday, April 14, 08:00 AM',
              amount: '05 Rounds',
              icon: <Activity className="h-4 w-4 text-green-500" />,
            },
            {
              goal: 'Push Up',
              time: 'Sunday, April 15, 08:00 AM',
              amount: '50 Pieces',
              icon: <Dumbbell className="h-4 w-4 text-blue-500" />,
            },
          ].map((item, index) => (
            <div key={index} className="flex items-center bg-gray-50 p-3 rounded-lg">
              <Avatar className="h-9 w-9 border-2 border-gray-200">
                <AvatarImage src={`/placeholder.svg?height=32&width=32`} alt={item.goal} />
                <AvatarFallback>{item.goal[0]}</AvatarFallback>
              </Avatar>
              <div className="ml-4 space-y-1 flex-1">
                <p className="text-sm font-medium leading-none">{item.goal}</p>
                <p className="text-xs text-muted-foreground flex items-center">
                  <Calendar className="mr-1 h-3 w-3" />
                  {item.time}
                </p>
              </div>
              <div className="font-medium text-gray-700 bg-gray-200 px-2 py-1 rounded-full text-xs flex items-center">
                {item.icon}
                <span className="ml-1">{item.amount}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
