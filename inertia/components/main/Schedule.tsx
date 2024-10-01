/* eslint-disable unicorn/filename-case */
import { Calendar, ChevronRight, Clock, Activity } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'

export function Schedule() {
  return (
    <Card className="shadow-lg rounded-lg bg-white overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between border-b pb-2 bg-gray-50">
        <CardTitle className="text-xl font-bold flex items-center">
          <Calendar className="mr-2 h-5 w-5 text-blue-500" />
          My Schedule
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
      <CardContent className="pt-4">
        <div className="space-y-4">
          {[
            {
              day: 'Monday',
              activity: 'Stretch',
              time: 'At 06:00',
              duration: '30 Reps',
              icon: <Activity className="h-4 w-4 text-green-500" />,
            },
            {
              day: 'Tuesday',
              activity: 'Back Stretch',
              time: 'At 08:00',
              duration: '10 Reps',
              icon: <Activity className="h-4 w-4 text-blue-500" />,
            },
            {
              day: 'Wednesday',
              activity: 'Yoga',
              time: 'At 06:00',
              duration: '20 min',
              icon: <Activity className="h-4 w-4 text-purple-500" />,
            },
          ].map((item, index) => (
            <div key={index} className="flex items-center border-b pb-2 last:border-b-0">
              <Avatar className="h-9 w-9 border-2 border-gray-200">
                <AvatarImage src={`/placeholder.svg?height=32&width=32`} alt={item.activity} />
                <AvatarFallback className="bg-blue-500 text-white">
                  {item.activity[0]}
                </AvatarFallback>
              </Avatar>
              <div className="ml-4 space-y-1 flex-1">
                <p className="text-sm font-medium leading-none text-gray-800">{item.day}</p>
                <div className="flex items-center text-sm text-gray-500">
                  {item.icon}
                  <span className="ml-1">{item.activity}</span>
                </div>
                <p className="text-xs text-gray-400 flex items-center">
                  <Clock className="mr-1 h-3 w-3" />
                  {item.time}
                </p>
              </div>
              <div className="font-medium text-gray-700 bg-gray-100 px-2 py-1 rounded-full text-xs">
                {item.duration}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
