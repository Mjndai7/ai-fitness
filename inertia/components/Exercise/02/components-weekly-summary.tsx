/* eslint-disable unicorn/filename-case */
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'
import { Calendar, Flame, CheckCircle } from 'lucide-react'

export function WeeklySummary() {
  return (
    <Card className="bg-white shadow-lg rounded-lg ">
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Weekly Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b pb-2">
            <div className="flex items-center">
              <Flame className="mr-2 text-green-500" />
              <span>Total Steps</span>
            </div>
            <span className="font-bold">61,135</span>
          </div>
          <div className="flex justify-between items-center border-b pb-2">
            <div className="flex items-center">
              <Calendar className="mr-2 text-blue-500" />
              <span>Avg. Daily Steps</span>
            </div>
            <span className="font-bold">8,733</span>
          </div>
          <div className="flex justify-between items-center border-b pb-2">
            <div className="flex items-center">
              <Flame className="mr-2 text-red-500" />
              <span>Total Calories</span>
            </div>
            <span className="font-bold">3,393 kcal</span>
          </div>
          <div className="flex justify-between items-center ">
            <div className="flex items-center">
              <CheckCircle className="mr-2 text-yellow-500" />
              <span>Active Days</span>
            </div>
            <span className="font-bold">5/7</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
