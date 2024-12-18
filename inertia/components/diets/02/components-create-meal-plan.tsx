import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card"
import { Button } from "~/components/ui/button"
import { ScrollArea } from "~/components/ui/scroll-area"
import { Trash2 } from "lucide-react"

interface Meal {
  name: string
  calories: number
  carbs: number
  protein: number
  fats: number
  type: string
  date: Date
}

interface RecentMealsProps {
  meals: Meal[]
  onDeleteMeal: (meal: Meal) => void
}

export function RecentMeals({ meals, onDeleteMeal }: RecentMealsProps) {
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  const sortedMeals = [...meals].sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, 10)

  return (
    <Card className="shadow-lg bg-white">
      <CardHeader className="p-4 bg-blue-100 text-black rounded-t-xl">
        <CardTitle className="text-2xl font-semibold">Recent Meals</CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <ScrollArea className="h-[400px] pr-4">
          {sortedMeals.length === 0 ? (
            <p className="text-center text-gray-500">No recent meals added yet.</p>
          ) : (
            sortedMeals.map((meal, index) => (
              <div key={index} className="mb-4 p-3 bg-gray-50 rounded-lg shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-lg text-gray-800">{meal.name}</h3>
                    <p className="text-sm text-gray-600 capitalize">{meal.type}</p>
                    <p className="text-xs text-gray-500">{formatDate(meal.date)}</p>
                  </div>
                  <Button 
                    onClick={() => onDeleteMeal(meal)} 
                    variant="ghost" 
                    size="sm"
                    className="text-red-500 hover:text-red-700 hover:bg-red-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <div className="mt-2 flex justify-between text-sm text-gray-700">
                  <span>Calories: {meal.calories}</span>
                  <span>Carbs: {meal.carbs}g</span>
                  <span>Protein: {meal.protein}g</span>
                  <span>Fats: {meal.fats}g</span>
                </div>
              </div>
            ))
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  )
}