"use client"

import { useState, useEffect } from "react"
import { Trash2, Edit2, Search } from 'lucide-react'
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogHeader } from "~/components/ui/dialog"
import { Button } from "~/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "~/components/ui/card"
import { Input } from "~/components/ui/input"
import { Label } from "~/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs"
import { ScrollArea } from "~/components/ui/scroll-area"
import mealData from "~/components/diets/02/meal-data.json";

type MealDataType = {
  suggestedMeals: {
    [key: string]: Meal[]
  };
  userMeals: Meal[];
};

const typedMealData = mealData as MealDataType;

const API_KEY = "fWqKXfxaEmdjjNSihhqs9cDdBoG6hsGcQlaIKGWT"
const API_URL = "https://api.nal.usda.gov/fdc/v1/foods/search"

interface Meal {
  id?: string;
  type: "breakfast" | "lunch" | "dinner" | "snack";
  name: string;
  calories: number;
  proteins?: number;
  carbs?: number;
  fats?: number;
}

interface MealPlannerProps {
  initialMeals?: Meal[];
  onDeleteMeal: (meal: Meal) => void;
  onUpdateMeal: (meal: Meal) => void;
}

export default function MealPlanner({ initialMeals, onDeleteMeal, onUpdateMeal }: MealPlannerProps) {
  const [meals, setMeals] = useState<Meal[]>(initialMeals || [])
  const [editingMeal, setEditingMeal] = useState<Meal | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const handleUpdateMeal = (updatedMeal: Meal) => {
    if (meals) {
      const updatedMeals = meals.map(meal => meal.id === updatedMeal.id ? updatedMeal : meal)
      setMeals(updatedMeals)
      onUpdateMeal(updatedMeal)
    }
    setEditingMeal(null)
  }

  const handleDeleteMeal = (mealToDelete: Meal) => {
    if (meals) {
      const updatedMeals = meals.filter(meal => meal.id !== mealToDelete.id)
      setMeals(updatedMeals)
      onDeleteMeal(mealToDelete)
    }
  }

  const searchFoods = async () => {
    if (!searchTerm) return
    setIsLoading(true)
    try {
      const response = await fetch(`${API_URL}?api_key=${API_KEY}&query=${searchTerm}`)
      const data = await response.json()
      setSearchResults(data.foods || [])
    } catch (error) {
      console.error("Error fetching food data:", error)
      setSearchResults([])
    }
    setIsLoading(false)
  }

  useEffect(() => {
    if (searchTerm) {
      const debounce = setTimeout(() => searchFoods(), 300)
      return () => clearTimeout(debounce)
    }
  }, [searchTerm])

  const convertApiMealToMeal = (apiMeal: any): Meal => {
    const nutrients = apiMeal.foodNutrients
    return {
      name: apiMeal.description,
      calories: nutrients.find((n: any) => n.nutrientName === "Energy")?.value || 0,
      carbs: nutrients.find((n: any) => n.nutrientName === "Carbohydrate, by difference")?.value || 0,
      proteins: nutrients.find((n: any) => n.nutrientName === "Protein")?.value || 0,
      fats: nutrients.find((n: any) => n.nutrientName === "Total lipid (fat)")?.value || 0,
      type: editingMeal?.type || "snack",
    }
  }

  return (
    <Card className="shadow-lg bg-white">
      <CardHeader className="text-black rounded-t-xl border-b">
        <CardTitle className="text-xl font-semibold flex justify-between">
          Meal Planner 
          <span className="text-sm">
            {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
        </CardTitle>  
      </CardHeader>
        
      <CardContent className="p-4">
        {meals && ["breakfast", "lunch", "dinner", "snack"].map((type) => (
          <div key={type} className="border-b mb-3 pb-3">
            <h3 className="font-semibold capitalize text-sm text-gray-600 mb-2">{type}</h3>
            {meals.filter(meal => meal.type === type).map((meal) => (
              <div key={meal.id} className="flex justify-between items-center py-2">
                <span className="text-sm">{meal.name}</span>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500">{meal.calories} cal</span>
                  <Button
                    onClick={() => setEditingMeal(meal)}
                    variant="ghost"
                    size="sm"
                    className="text-blue-500 hover:text-blue-700"
                  >
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button
                    onClick={() => handleDeleteMeal(meal)}
                    variant="ghost"
                    size="sm"
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ))}
      </CardContent>
      
      <Dialog open={!!editingMeal} onOpenChange={() => setEditingMeal(null)}>
        <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center text-gray-800 mb-4">
              Edit {editingMeal?.type} Meal
            </DialogTitle>
          </DialogHeader>
          <ScrollArea className="flex-grow">
            <Tabs defaultValue="custom" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="suggested">Suggested</TabsTrigger>
                <TabsTrigger value="search">Search</TabsTrigger>
                <TabsTrigger value="custom">Custom</TabsTrigger>
              </TabsList>

              <TabsContent value="suggested" className="space-y-4">
                {editingMeal && typedMealData.suggestedMeals[editingMeal.type]?.map((meal, index) => (
                  <div key={index} className="flex justify-between items-center p-3 border-b">
                    <div>
                      <span className="text-gray-800 font-medium">{meal.name}</span>
                      <p className="text-sm text-gray-500">
                        {meal.calories} cal | {meal.carbs}g carbs | {meal.proteins}g protein | {meal.fats}g fats
                      </p>
                    </div>
                    <Button
                      onClick={() => handleUpdateMeal({ ...meal, id: editingMeal.id, type: editingMeal.type })}
                      variant="secondary"
                      size="sm"
                    >
                      Select
                    </Button>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="search" className="space-y-4">
                <div className="flex space-x-2">
                  <Input
                    placeholder="Search for a food..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <Button onClick={searchFoods}>
                    <Search className="w-4 h-4 mr-2" /> Search
                  </Button>
                </div>
                <ScrollArea className="h-[300px]">
                  {isLoading ? (
                    <p>Loading...</p>
                  ) : (
                    searchResults.map((food, index) => (
                      <div key={index} className="flex justify-between items-center p-3 border-b">
                        <span className="text-gray-800">{food.description}</span>
                        <Button
                          onClick={() => handleUpdateMeal({ ...convertApiMealToMeal(food), id: editingMeal?.id, type: editingMeal?.type || "snack" })}
                          variant="secondary"
                          size="sm"
                        >
                          Select
                        </Button>
                      </div>
                    ))
                  )}
                </ScrollArea>
              </TabsContent>

              <TabsContent value="custom" className="space-y-4">
                {editingMeal && (
                  <form onSubmit={(e) => {
                    e.preventDefault()
                    handleUpdateMeal(editingMeal)
                  }}>
                    <div className="grid gap-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Name</Label>
                          <Input
                            id="name"
                            value={editingMeal.name}
                            onChange={(e) => setEditingMeal({ ...editingMeal, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="calories">Calories</Label>
                          <Input
                            id="calories"
                            type="number"
                            value={editingMeal.calories}
                            onChange={(e) => setEditingMeal({ ...editingMeal, calories: Number(e.target.value) })}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="carbs">Carbs (g)</Label>
                          <Input
                            id="carbs"
                            type="number"
                            value={editingMeal.carbs || 0}
                            onChange={(e) => setEditingMeal({ ...editingMeal, carbs: Number(e.target.value) })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="proteins">Protein (g)</Label>
                          <Input
                            id="proteins"
                            type="number"
                            value={editingMeal.proteins || 0}
                            onChange={(e) => setEditingMeal({ ...editingMeal, proteins: Number(e.target.value) })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="fats">Fats (g)</Label>
                          <Input
                            id="fats"
                            type="number"
                            value={editingMeal.fats || 0}
                            onChange={(e) => setEditingMeal({ ...editingMeal, fats: Number(e.target.value) })}
                          />
                        </div>
                      </div>
                      <Button type="submit" className="w-full">Update Meal</Button>
                    </div>
                  </form>
                )}
              </TabsContent>
            </Tabs>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </Card>
  )
}

