/* eslint-disable unicorn/filename-case */
import { BarChart } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'

export function GoalProgress() {
  return (
    <Card>
      <CardHeader className="flex flex-row shadow-sm items-center justify-between pb-2">
        <CardTitle className="text-xl font-bold flex items-center">
          <BarChart className="mr-2 h-[26] w-[26px]" />
          Goal Progress
        </CardTitle>
        <Select defaultValue="weekly">
          <SelectTrigger className="w-[120px]">
            <SelectValue placeholder="Select view" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="daily">Daily</SelectItem>
            <SelectItem value="weekly">Weekly</SelectItem>
            <SelectItem value="monthly">Monthly</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between space-x-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
            <div key={day} className="flex flex-col items-center">
              <div className="flex justify-between w-[25px] md:w-[50px] h-[150px] space-x-[2px] mb-2">
                <div
                  className="w-[10px] rounded-sm bg-cyan-500 self-end"
                  style={{ height: `${Math.random() * 100}%` }}
                ></div>
                <div
                  className="w-[10px] rounded-sm  bg-orange-400 self-end"
                  style={{ height: `${Math.random() * 100}%` }}
                ></div>
                <div
                  className="w-[10px] rounded-sm  bg-purple-500 self-end"
                  style={{ height: `${Math.random() * 100}%` }}
                ></div>
              </div>
              <div className="text-sm font-medium">{day}</div>
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-6 mt-6 text-sm">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-cyan-500 rounded-full mr-2"></div>Workout
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-orange-400 rounded-full mr-2"></div>Calories
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>Steps
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
