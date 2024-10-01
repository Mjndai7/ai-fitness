/* eslint-disable unicorn/filename-case */
import { Utensils, Apple } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'

export function FoodTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-bold flex items-center">
          <Utensils className="mr-2 h-5 w-5 text-green-500" />
          Food Intake
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Food</TableHead>
              <TableHead>Meal</TableHead>
              <TableHead>Calories</TableHead>
              <TableHead>Time</TableHead>
              <TableHead>Carbs</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[
              {
                food: 'Burrito',
                meal: 'Lunch',
                calories: '650 kcal',
                time: '01:00 PM',
                carbs: '80 gm',
                icon: <Utensils className="h-4 w-4 text-gray-500" />,
              },
              {
                food: 'Grilled Chicken',
                meal: 'Dinner',
                calories: '350 kcal',
                time: '07:00 PM',
                carbs: '0 gm',
                icon: <Utensils className="h-4 w-4 text-gray-500" />,
              },
              {
                food: 'Apple',
                meal: 'Snack',
                calories: '95 kcal',
                time: '03:30 PM',
                carbs: '25 gm',
                icon: <Apple className="h-4 w-4 text-red-500" />,
              },
            ].map((item, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium flex items-center">
                  {item.icon}
                  <span className="ml-2">{item.food}</span>
                </TableCell>
                <TableCell>{item.meal}</TableCell>
                <TableCell>{item.calories}</TableCell>
                <TableCell>{item.time}</TableCell>
                <TableCell>{item.carbs}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
