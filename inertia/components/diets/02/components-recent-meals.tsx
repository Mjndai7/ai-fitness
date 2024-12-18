/* eslint-disable unicorn/filename-case */
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'
import { HandPlatter } from 'lucide-react' // Import a Lucide icon for meals

export function RecentMeals({ recentMeals = [] }) { // Default value for recentMeals
  return (
    <Card className="bg-white rounded-2xl shadow-lg border-transparent">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-800">Recent Meals</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {recentMeals.map((meal, index) => (
            <li
              key={index}
              className="flex items-center justify-between border-b border-gray-200 last:border-0"
            >
              <div className="w-full flex gap-4 items-center">
                {/* Render the icon properly */}
                {meal.icon ? <meal.icon className="w-5 h-5 text-gray-600" /> : <HandPlatter className="w-5 h-5 text-gray-600" />} 
                <span className="text-gray-800">{meal.name}</span>
              </div>
              <span className="text-gray-500">{meal.calories} kcal</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
