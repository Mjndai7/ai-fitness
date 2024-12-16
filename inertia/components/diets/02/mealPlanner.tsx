"use client"

import { useState, useEffect } from "react"
import { Plus, Search, Trash2 } from 'lucide-react'
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogHeader } from "~/components/ui/dialog"
import { Button } from "~/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "~/components/ui/card"
import { Input } from "~/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs"
import { Label } from "~/components/ui/label"
import { ScrollArea } from "~/components/ui/scroll-area"
import { Progress } from "~/components/ui/progress"
import mealData from './meal-data.json'

const mealTypes = ["breakfast", "lunch", "dinner", "snack"]
const API_KEY = "fWqKXfxaEmdjjNSihhqs9cDdBoG6hsGcQlaIKGWT"
const API_URL = "https://api.nal.usda.gov/fdc/v1/foods/search"

interface Meal {
  id?: string;
  name: string;
  details?: string;
  calories: number;
  proteins: number;
  carbs: number;
  fats: number;
  mealType: "breakfast" | "lunch" | "dinner" | "snack";
  day: string;
}

interface MealPlannerProps {
  onAddMeal: (meal: Meal) => void
  onDeleteMeal: (meal: Meal) => void
}

export default function MealPlanner({ onAddMeal, onDeleteMeal }: MealPlannerProps) {
  const [meals, setMeals] = useState<Meal[]>([])
  const [newMeal, setNewMeal] = useState<Meal>({
    name: "",
    calories: 0,
    carbs: 0,
    protein: 0,
    fats: 0,
    mealType: "",
    day: "",
  })
  const [searchTerm, setSearchTerm] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [activeMealType, setActiveMealType] = useState<string>("")
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    fetchMeals()
  }, [])

  const fetchMeals = async () => {
    try {
      const response = await fetch('/api/v1/diets')
      if (!response.ok) throw new Error('Failed to fetch meals')
      const data = await response.json()
      setMeals(data.data)
    } catch (error) {
      console.error('Error fetching meals:', error)
    }
  }

  const handleAddMeal = async (meal: Meal) => {
    const updatedMeal = { 
      ...meal, 
      day: new Date().toISOString().split("T")[0],
      mealType: activeMealType as "breakfast" | "lunch" | "dinner" | "snack"
    };
    try {
      const response = await fetch('/api/v1/diets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedMeal),
      })
      if (!response.ok) throw new Error('Failed to add meal')
      const data = await response.json()
      setMeals([data.data, ...meals])
      onAddMeal(data.data)
      resetNewMeal()
    } catch (error) {
      console.error('Error adding meal:', error)
    }
  }

  const handleDeleteMeal = async (mealToDelete: Meal) => {
    if (!mealToDelete.id) return
    try {
      const response = await fetch(`/api/v1/diets/${mealToDelete.id}`, {
        method: 'DELETE',
      })
      if (!response.ok) throw new Error('Failed to delete meal')
      const updatedMeals = meals.filter((meal) => meal !== mealToDelete)
      setMeals(updatedMeals)
      onDeleteMeal(mealToDelete)
    } catch (error) {
      console.error('Error deleting meal:', error)
    }
  }

  const resetNewMeal = () => {
    setNewMeal({
      name: "",
      calories: 0,
      carbs: 0,
      protein: 0,
      fats: 0,
      mealType: "",
      day: "",
    })
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setNewMeal((prevMeal) => ({
      ...prevMeal,
      [name]: name === "name" ? value : Number(value),
    }))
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

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  const calculatePercentages = (meal: Meal) => {
    const totalGrams = meal.carbs + meal.proteins + meal.fats
    return {
      carbs: ((meal.carbs / totalGrams) * 100).toFixed(1),
      protein: ((meal.proteins / totalGrams) * 100).toFixed(1),
      fats: ((meal.fats / totalGrams) * 100).toFixed(1)
    }
  }

  const calculateTotalNutrients = (meals: Meal[]) => {
    return meals.reduce((total, meal) => {
      total.calories += meal.calories
      total.carbs += meal.carbs
      total.protein += meal.proteins
      total.fats += meal.fats
      return total
    }, { calories: 0, carbs: 0, protein: 0, fats: 0 })
  }

  const totalNutrients = calculateTotalNutrients(meals)

  const convertApiMealToMeal = (apiMeal: any): Meal => {
    const nutrients = apiMeal.foodNutrients;
    return {
      name: apiMeal.description,
      calories: nutrients.find((n: any) => n.nutrientName === "Energy")?.value || 0,
      carbs: nutrients.find((n: any) => n.nutrientName === "Carbohydrate, by difference")?.value || 0,
      proteins: nutrients.find((n: any) => n.nutrientName === "Protein")?.value || 0,
      fats: nutrients.find((n: any) => n.nutrientName === "Total lipid (fat)")?.value || 0,
      mealType: activeMealType as "breakfast" | "lunch" | "dinner" | "snack",
      day: new Date().toISOString().split("T")[0],
    };
  };

  return (
    <Card className="shadow-lg bg-white">
      <CardHeader className=" text-black rounded-t-xl border-b">
        <CardTitle className="text-xl font-semibold flex justify-between">
          Meal Planner 
          <span className="text-sm">
          {formatDate(new Date())}
          </span>
          </CardTitle>  
      </CardHeader>
        
      <CardContent className="p-4">
      <div className="mb-6">
          <div className="grid grid-cols-4 gap-4">
            <div>
              <Label>Calories</Label>
              <p className="text-sm font-bold text-gray-600 mt-1">{totalNutrients.calories} kcal</p>
            </div>
            <div>
              <Label>Carbs</Label>
              <p className="text-sm font-bold text-gray-600 mt-1">{totalNutrients.carbs}g</p>
            </div>
            <div>
              <Label>Protein</Label>
              <p className="text-sm font-bold text-gray-600 mt-1">{totalNutrients.protein}g</p>
            </div>
            <div>
              <Label>Fats</Label>
              <p className="text-sm font-bold text-gray-600 mt-1">{totalNutrients.fats}g</p>
            </div>
          </div>
        </div>
        {mealTypes.map((type) => (
          <div key={type} className="border-b mb-3 pb-3">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold capitalize text-sm text-gray-600">{type}</h3>
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    onClick={() => setActiveMealType(type)}
                    variant="outline"
                    className="text-orange-500 hover:bg-green-50 h-8"
                  >
                    <Plus className="w-4 h-4 mr-1" /> Add {type}
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-hidden flex flex-col">
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-center text-gray-800 mb-4">
                      Add {type} Meal
                    </DialogTitle>
                  </DialogHeader>
                  <ScrollArea className="flex-grow">
                    <Tabs defaultValue="suggested" className="w-full">
                      <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="suggested">Suggested</TabsTrigger>
                        <TabsTrigger value="search">Search</TabsTrigger>
                        <TabsTrigger value="custom">Custom</TabsTrigger>
                      </TabsList>

                      <TabsContent value="suggested" className="space-y-4">
                        {mealData.suggestedMeals[type as keyof typeof mealData.suggestedMeals].map((meal, index) => (
                          <div key={index} className="flex justify-between items-center p-3 border-b">
                            <div>
                              <span className="text-gray-800 font-medium">{meal.name}</span>
                              <p className="text-sm text-gray-500">
                                {meal.calories} cal | {meal.carbs}g carbs | {meal.protein}g protein | {meal.fats}g fats
                              </p>
                            </div>
                            <Button
                              onClick={() => handleAddMeal(meal)}
                              variant="secondary"
                              size="sm"
                            >
                              Add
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
                                  onClick={() => handleAddMeal(convertApiMealToMeal(food))}
                                  variant="secondary"
                                  size="sm"
                                >
                                  Add
                                </Button>
                              </div>
                            ))
                          )}
                        </ScrollArea>
                      </TabsContent>

                      <TabsContent value="custom" className="space-y-4">
                        <div className="grid gap-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="name">Name</Label>
                              <Input
                                id="name"
                                placeholder="Meal Name"
                                name="name"
                                value={newMeal.name}
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="calories">Calories</Label>
                              <Input
                                id="calories"
                                placeholder="Calories"
                                type="number"
                                name="calories"
                                value={newMeal.calories}
                                onChange={handleInputChange}
                              />
                            </div>
                          </div>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="carbs">Carbs (g)</Label>
                              <Input
                                id="carbs"
                                placeholder="Carbs"
                                type="number"
                                name="carbs"
                                value={newMeal.carbs}
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="protein">Protein (g)</Label>
                              <Input
                                id="protein"
                                placeholder="Protein"
                                type="number"
                                name="protein"
                                value={newMeal.proteins}
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="fats">Fats (g)</Label>
                              <Input
                                id="fats"
                                placeholder="Fats"
                                type="number"
                                name="fats"
                                value={newMeal.fats}
                                onChange={handleInputChange}
                              />
                            </div>
                          </div>
                          <Button onClick={() => handleAddMeal(newMeal)} className="bg-[#ff8e28] w-full">
                            Add Custom Meal
                          </Button>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </ScrollArea>
                </DialogContent>
              </Dialog>
            </div>
            {meals.filter(meal => meal.mealType === type).map((meal, index) => (
              <div key={index} className="flex justify-between items-center py-2">
                <span 
                  className="text-sm cursor-pointer hover:text-blue-600"
                  onClick={() => setSelectedMeal(meal)}
                >
                  {meal.name}
                </span>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500">{meal.calories} cal</span>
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
      {selectedMeal && (
        <Dialog open={!!selectedMeal} onOpenChange={() => setSelectedMeal(null)}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{selectedMeal.name}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label>Calories</Label>
                <Progress value={(selectedMeal.calories / 800) * 100} className="h-2" />
                <p className="text-sm">{selectedMeal.calories} kcal</p>
              </div>
              <div className="space-y-2">
                <Label>Carbs</Label>
                <Progress value={(selectedMeal.carbs / 100) * 100} className="h-2" />
                <p className="text-sm">{selectedMeal.carbs}g ({calculatePercentages(selectedMeal).carbs}%)</p>
              </div>
              <div className="space-y-2">
                <Label>Protein</Label>
                <Progress value={(selectedMeal.proteins / 50) * 100} className="h-2" />
                <p className="text-sm">{selectedMeal.proteins}g ({calculatePercentages(selectedMeal).protein}%)</p>
              </div>
              <div className="space-y-2">
                <Label>Fats</Label>
                <Progress value={(selectedMeal.fats / 30) * 100} className="h-2" />
                <p className="text-sm">{selectedMeal.fats}g ({calculatePercentages(selectedMeal).fats}%)</p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </Card>
  )
}

