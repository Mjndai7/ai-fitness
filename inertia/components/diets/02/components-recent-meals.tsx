/* eslint-disable unicorn/filename-case */
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'
import { IconPlate } from 'lucide-react' // Import a Lucide icon for meals

export function RecentMeals({ recentMeals }) {
  return (
    <Card className="bg-white rounded-2xl  shadow-lg border-transparent ">
      {' '}
      {/* Added background and shadow for a clean look */}
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-800">Recent Meals</CardTitle>{' '}
        {/* Adjusted text styling */}
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {recentMeals.map((meal, index) => (
            <li
              key={index}
              className="flex items-center justify-between border-b border-gray-200 last:border-0"
            >
              {' '}
              {/* Added padding and border for separation */}
              <div className="w-full flex col gap-4 items-center">
                <meal.icon className="w-5 h-5 text-gray-600 " />{' '}
                {/* Adjusted icon size and color */}
                <span className="text-gray-800">{meal.name}</span>{' '}
                {/* Text color for better readability */}
              </div>
              <span className="text-gray-500">{meal.calories} kcal</span>{' '}
              {/* Changed calories text color for subtlety */}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
