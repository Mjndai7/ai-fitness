import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'
import { Button } from '~/components/ui/button'
import { Input } from '~/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '~/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '~/components/ui/dialog'

import { Plus } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '~/components/ui/tabs'
import { useState } from 'react'

const mealSuggestions = [
  { name: 'Grilled Chicken Salad', calories: 350, carbs: 10, protein: 40, fats: 15 },
  { name: 'Salmon with Quinoa', calories: 420, carbs: 30, protein: 35, fats: 20 },
  { name: 'Vegetarian Stir Fry', calories: 300, carbs: 40, protein: 15, fats: 10 },
  { name: 'Greek Yogurt with Berries', calories: 200, carbs: 25, protein: 20, fats: 5 },
]

export function CreateMealPlan({ meals, setMeals }) {
  const [newMeal, setNewMeal] = useState({
    name: '',
    calories: '',
    carbs: '',
    protein: '',
    fats: '',
    type: '',
  })

  const handleAddMeal = (meal) => {
    setMeals([...meals, meal])
    setNewMeal({ name: '', calories: '', carbs: '', protein: '', fats: '', type: '' })
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setNewMeal({ ...newMeal, [name]: value })
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Create Meal Plan</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {meals.map((meal, index) => (
            <div key={index} className="flex justify-between items-center">
              <span>{meal.name}</span>
              <span>
                {meal.calories} kcal - C:{meal.carbs}g P:{meal.protein}g F:{meal.fats}g
              </span>
            </div>
          ))}
          <Dialog>
            <DialogTrigger asChild>
              <Button className="w-full">
                <Plus className="w-4 h-4 mr-2" /> Add Meal
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add a New Meal</DialogTitle>
              </DialogHeader>
              <Tabs defaultValue="suggestions" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="suggestions">Suggestions</TabsTrigger>
                  <TabsTrigger value="custom">Custom Meal</TabsTrigger>
                </TabsList>
                <TabsContent value="suggestions">
                  <div className="grid gap-4 py-4">
                    {mealSuggestions.map((meal, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span>{meal.name}</span>
                        <span>{meal.calories} kcal</span>
                        <Button onClick={() => handleAddMeal(meal)}>Add</Button>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="custom">
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <label htmlFor="name" className="text-right">
                        Name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={newMeal.name}
                        onChange={handleInputChange}
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <label htmlFor="calories" className="text-right">
                        Calories
                      </label>
                      <Input
                        id="calories"
                        name="calories"
                        type="number"
                        value={newMeal.calories}
                        onChange={handleInputChange}
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <label htmlFor="carbs" className="text-right">
                        Carbs (g)
                      </label>
                      <Input
                        id="carbs"
                        name="carbs"
                        type="number"
                        value={newMeal.carbs}
                        onChange={handleInputChange}
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <label htmlFor="protein" className="text-right">
                        Protein (g)
                      </label>
                      <Input
                        id="protein"
                        name="protein"
                        type="number"
                        value={newMeal.protein}
                        onChange={handleInputChange}
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <label htmlFor="fats" className="text-right">
                        Fats (g)
                      </label>
                      <Input
                        id="fats"
                        name="fats"
                        type="number"
                        value={newMeal.fats}
                        onChange={handleInputChange}
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <label htmlFor="type" className="text-right">
                        Type
                      </label>
                      <Select
                        name="type"
                        onValueChange={(value) => setNewMeal({ ...newMeal, type: value })}
                      >
                        <SelectTrigger className="col-span-3">
                          <SelectValue placeholder="Select meal type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="breakfast">Breakfast</SelectItem>
                          <SelectItem value="lunch">Lunch</SelectItem>
                          <SelectItem value="dinner">Dinner</SelectItem>
                          <SelectItem value="snack">Snack</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button onClick={() => handleAddMeal(newMeal)}>Add Custom Meal</Button>
                </TabsContent>
              </Tabs>
            </DialogContent>
          </Dialog>
        </div>
      </CardContent>
    </Card>
  )
}
