/* eslint-disable unicorn/filename-case */
import { Moon, Coffee, Cookie, Sun } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { Badge } from '../ui/badge'

const mealTypeIcons = {
  breakfast: Coffee,
  lunch: Sun,
  dinner: Moon,
  snack: Cookie,
}

const meals = [
  { name: "Oatmeal with Berries", type: "breakfast", time: "08:30 AM", calories: 350, carbs: 45 },
  { name: "Grilled Chicken Salad", type: "lunch", time: "12:45 PM", calories: 420, carbs: 15 },
  { name: "Protein Bar", type: "snack", time: "03:30 PM", calories: 200, carbs: 20 },
  { name: "Salmon with Quinoa", type: "dinner", time: "07:15 PM", calories: 550, carbs: 40 },
]

const getMealTypeColor = (type: string) => {
  switch (type) {
    case "breakfast": return "bg-orange-100 text-orange-800"
    case "lunch": return "bg-blue-100 text-blue-800"
    case "dinner": return "bg-gray-100 text-gray-800"
    case "snack": return "bg-orange-100 text-orange-800"
    default: return "bg-gray-100 text-gray-800"
  }
}

export default function FoodTable() {
  return (
    <Card className="w-full">
      <CardHeader className='flex '>
        <CardTitle className="text-xl font-bold text-gray-800 flex justify-between items-center">
          Recent Meals
        <div className="">
          <a rel="stylesheet" href="/">
          view more
          </a>
        </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Mobile view */}
        <div className=" md:hidden">
          {meals.map((meal, index) => {
            const IconComponent = mealTypeIcons[meal.type as keyof typeof mealTypeIcons]
            return (
              <div key={index} className="flex items-center space-x-2  rounded-lg bg-white ">
                <div className={`p-2 rounded-full ${getMealTypeColor(meal.type)}`}>
                  <IconComponent className="h-5 w-5" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-sm font-medium text-gray-800">{meal.name}</h3>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <Badge variant="secondary" className={getMealTypeColor(meal.type)}>
                      {meal.type}
                    </Badge>
                    <span>{meal.time}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-800">{meal.calories} cal</p>
                  <p className="text-sm text-gray-500">{meal.carbs}g carbs</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Desktop view */}
        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Meal</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Calories</TableHead>
                <TableHead>Carbs</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {meals.map((meal, index) => {
                const IconComponent = mealTypeIcons[meal.type as keyof typeof mealTypeIcons]
                return (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{meal.name}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <div className={`p-1 rounded-full ${getMealTypeColor(meal.type)}`}>
                          <IconComponent className="h-4 w-4" />
                        </div>
                        <Badge variant="secondary" className={getMealTypeColor(meal.type)}>
                          {meal.type}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>{meal.time}</TableCell>
                    <TableCell>{meal.calories} cal</TableCell>
                    <TableCell>{meal.carbs}g</TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}