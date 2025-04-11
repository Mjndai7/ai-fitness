'use client'

import { useEffect, useState } from 'react'
import { format } from 'date-fns'
import {
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  UtensilsIcon,
  Flame,
  Coffee,
  Pizza,
  Wine,
  Edit,
  Trash2,
  Plus,
  Loader2,
} from 'lucide-react'

import { Button } from '~/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card'
import { Progress } from '~/components/ui/progress'
import { Separator } from '~/components/ui/separator'
import { Calendar } from '~/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '~/components/ui/popover'
import { Badge } from '~/components/ui/badge'

import { ConfirmDialog } from '~/components/confirm-dialog'
import WaterIntakeTracker from '~/components/water-intake-tracker'
import { MealFormModal } from '~/components/meal-formal-modal'

import { deleteDiet, getDiets } from '~/utils/diet-api'
import type { Diet } from '~/types/diet'

import { toast, Toaster } from 'sonner'

const getMealIcon = (type: string) => {
  switch (type) {
    case 'breakfast':
      return Coffee
    case 'lunch':
      return Pizza
    case 'dinner':
      return UtensilsIcon
    case 'snack':
      return Wine
    default:
      return UtensilsIcon
  }
}

export default function MealDashboard() {
  const [date, setDate] = useState<Date>(new Date())
  const [meals, setMeals] = useState<Diet[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState({
    caloriesConsumed: 0,
    caloriesTarget: 2000,
    caloriesBurned: 0,
    macros: {
      proteins: 0,
      carbs: 0,
      fats: 0,
    },
    macrosTarget: {
      proteins: 150,
      carbs: 250,
      fats: 70,
    },
  })

  // Modal states
  const [mealModalOpen, setMealModalOpen] = useState(false)
  const [selectedMeal, setSelectedMeal] = useState<Diet | undefined>(undefined)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [mealToDelete, setMealToDelete] = useState<number | undefined>(undefined)
  const [deleteLoading, setDeleteLoading] = useState(false)

  // Fetch diets on component mount and when date changes
  useEffect(() => {
    try {
      fetchDiets()
    } catch (error) {
      console.error('Failed to fetch diets in useEffect:', error)
      setMeals([])
      calculateProgress([])
      setIsLoading(false)
    }
  }, [date])

  // Fetch diets from the API
  const fetchDiets = async () => {
    setIsLoading(true)
    const formattedDate = format(date, 'yyyy-MM-dd')

    try {
      const response = await getDiets(1, 100, 'created_at', 'desc')
      console.log('API Response:', response)

      if (!response) {
        console.warn('No response from diet API, using fallback data')
        setMeals([])
        calculateProgress([])
        return
      }

      if (Array.isArray(response)) {
        const filteredDiets = response.filter((diet) => diet.day === formattedDate)
        setMeals(filteredDiets)
        calculateProgress(filteredDiets)
      } else {
        console.warn('Response is not an array, using fallback data')
        setMeals([])
        calculateProgress([])
      }
    } catch (error) {
      console.error('Error fetching diets:', error)
      toast.error('Failed to fetch meals')
      setMeals([])
      calculateProgress([])
    } finally {
      setIsLoading(false)
    }
  }

  // Calculate progress from meals
  const calculateProgress = (diets: Diet[]) => {
    const caloriesConsumed = diets.reduce((sum, diet) => sum + (diet.calories || 0), 0)
    const proteins = diets.reduce((sum, diet) => sum + (diet.proteins || 0), 0)
    const carbs = diets.reduce((sum, diet) => sum + (diet.carbs || 0), 0)
    const fats = diets.reduce((sum, diet) => sum + (diet.fats || 0), 0)

    setProgress((prev) => ({
      ...prev,
      caloriesConsumed,
      macros: {
        proteins,
        carbs,
        fats,
      },
    }))
  }

  // Open modal for adding a new meal
  const handleAddMeal = () => {
    setSelectedMeal(undefined)
    setMealModalOpen(true)
  }

  // Open modal for editing an existing meal
  const handleEditMeal = (meal: Diet) => {
    setSelectedMeal(meal)
    setMealModalOpen(true)
  }

  // Open confirmation dialog for deleting a meal
  const handleDeleteMealClick = (mealId: number) => {
    setMealToDelete(mealId)
    setDeleteDialogOpen(true)
  }

  // Delete a meal
  const handleDeleteMeal = async () => {
    if (mealToDelete) {
      setDeleteLoading(true)

      await deleteDiet(mealToDelete, {
        onSuccess: () => {
          // Refresh the diets list
          fetchDiets()
          setDeleteDialogOpen(false)
          setMealToDelete(undefined)
        },
        onError: () => {
          toast.error('Failed to delete meal')
        },
        onFinish: () => {
          setDeleteLoading(false)
        },
      })
    }
  }

  // Handle meal save (create or update)
  const handleMealSaved = () => {
    fetchDiets()
  }

  // Toggle meal eaten status
  const handleToggleMealStatus = (meal: Diet) => {
    // This would be implemented with an update API call
    toast.info('This feature is not implemented yet')
  }

  // Handle date change
  const handleDateChange = (newDate: Date | undefined) => {
    if (newDate) {
      setDate(newDate)
    }
  }

  // Navigate to previous day
  const goToPreviousDay = () => {
    const newDate = new Date(date)
    newDate.setDate(newDate.getDate() - 1)
    setDate(newDate)
  }

  // Navigate to next day
  const goToNextDay = () => {
    const newDate = new Date(date)
    newDate.setDate(newDate.getDate() + 1)
    setDate(newDate)
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Toaster position="top-right" />

      <header className=" top-0 z-10 grid md:flex-col h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
        <div className="flex flex-1 items-center gap-2">
          <h1 className="text-xl font-semibold">Meal & Progress Tracker</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={goToPreviousDay}>
              <ChevronLeftIcon className="h-4 w-4" />
            </Button>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-[240px] justify-start text-left font-normal">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {format(date, 'PPP')}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar mode="single" selected={date} onSelect={handleDateChange} initialFocus />
              </PopoverContent>
            </Popover>
            <Button variant="outline" size="icon" onClick={goToNextDay}>
              <ChevronRightIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Meals Section - Takes 2/3 of the space on large screens */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Meals</h2>
                <p className="text-muted-foreground">
                  Manage your meals for {format(date, 'MMMM d, yyyy')}
                </p>
              </div>
              <Button onClick={handleAddMeal}>
                <Plus className="mr-2 h-4 w-4" /> Add Meal
              </Button>
            </div>

            {isLoading ? (
              <div className="flex justify-center items-center h-40">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <div className="space-y-4">
                {meals.length === 0 ? (
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center py-10">
                      <UtensilsIcon className="h-10 w-10 text-muted-foreground mb-4" />
                      <p className="text-lg font-medium">No meals added yet</p>
                      <p className="text-sm text-muted-foreground mb-4">
                        Start by adding your first meal for the day
                      </p>
                      <Button onClick={handleAddMeal}>
                        <Plus className="mr-2 h-4 w-4" /> Add Meal
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-3">
                    {meals.map((meal) => {
                      const Icon = getMealIcon(meal.mealType || 'breakfast')
                      return (
                        <Card key={meal.id} className="overflow-hidden">
                          <CardHeader className="bg-muted/40 pb-2">
                            <div className="flex justify-between items-start">
                              <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                                  <Icon className="h-4 w-4 text-primary" />
                                </div>
                                <div>
                                  <CardTitle className="text-base">{meal.name}</CardTitle>
                                  <CardDescription className="text-xs">
                                    {meal.mealType &&
                                      meal.mealType.charAt(0).toUpperCase() +
                                        meal.mealType.slice(1)}
                                  </CardDescription>
                                </div>
                              </div>
                              {meal.dietaryPreference && (
                                <Badge
                                  variant="outline"
                                  className="bg-green-100 text-green-800 border-green-200"
                                >
                                  {meal.dietaryPreference}
                                </Badge>
                              )}
                            </div>
                          </CardHeader>
                          <CardContent className="pt-4">
                            {meal.details && (
                              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                                {meal.details}
                              </p>
                            )}

                            <div className="flex justify-between items-center">
                              <div className="flex gap-3 text-xs">
                                <span className="font-medium">Calories: {meal.calories || 0}</span>
                                <span>•</span>
                                <span>P: {meal.proteins || 0}g</span>
                                <span>•</span>
                                <span>C: {meal.carbs || 0}g</span>
                                <span>•</span>
                                <span>F: {meal.fats || 0}g</span>
                              </div>
                              <div className="flex gap-2">
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() => handleEditMeal(meal)}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-8 w-8 text-destructive"
                                  onClick={() => handleDeleteMealClick(meal.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                )}
              </div>
            )}
            <div className="pt-2">
              <WaterIntakeTracker
                dietId={meals.length > 0 ? meals[0].id : undefined}
                initialWaterIntake={meals.length > 0 ? meals[0].waterIntake || 0 : 0}
                onUpdate={(newTotal) => {
                  // This would update the water intake in the UI immediately
                  // while the API call is handled within the component
                  toast.success(`Water intake updated: ${newTotal}ml`)
                }}
              />
            </div>
          </div>

          {/* Progress Section - Takes 1/3 of the space on large screens */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Nutrition Summary</CardTitle>
                <CardDescription>Your calorie and macronutrient intake</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Flame className="h-4 w-4 text-orange-500" />
                      <span className="text-sm font-medium">Calories</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {progress.caloriesConsumed} / {progress.caloriesTarget}
                    </span>
                  </div>
                  <Progress
                    value={(progress.caloriesConsumed / progress.caloriesTarget) * 100}
                    className="h-2"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Consumed: {progress.caloriesConsumed}</span>
                    <span>Burned: {progress.caloriesBurned}</span>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <span className="text-sm font-medium">Macronutrients</span>
                  <div className="space-y-2">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span>Protein</span>
                        <span className="text-muted-foreground">
                          {progress.macros.proteins}g / {progress.macrosTarget.proteins}g
                        </span>
                      </div>
                      <Progress
                        value={(progress.macros.proteins / progress.macrosTarget.proteins) * 100}
                        className="h-1"
                      />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span>Carbs</span>
                        <span className="text-muted-foreground">
                          {progress.macros.carbs}g / {progress.macrosTarget.carbs}g
                        </span>
                      </div>
                      <Progress
                        value={(progress.macros.carbs / progress.macrosTarget.carbs) * 100}
                        className="h-1"
                      />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span>Fat</span>
                        <span className="text-muted-foreground">
                          {progress.macros.fats}g / {progress.macrosTarget.fats}g
                        </span>
                      </div>
                      <Progress
                        value={(progress.macros.fats / progress.macrosTarget.fats) * 100}
                        className="h-1"
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="rounded-lg bg-muted p-4">
                  <div className="flex items-center gap-4">
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium leading-none">Net Calories</p>
                      <p className="text-sm text-muted-foreground">
                        {progress.caloriesConsumed - progress.caloriesBurned} cal
                      </p>
                    </div>
                    <div
                      className={`rounded-md px-2 py-1 text-sm ${
                        progress.caloriesConsumed - progress.caloriesBurned <=
                        progress.caloriesTarget
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {progress.caloriesConsumed - progress.caloriesBurned <=
                      progress.caloriesTarget
                        ? 'On Track'
                        : 'Over Target'}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Meal Distribution</CardTitle>
                <CardDescription>Breakdown by meal type</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {['breakfast', 'lunch', 'dinner', 'snack'].map((mealType) => {
                  const mealTypeCount = meals.filter((meal) => meal.mealType === mealType).length
                  const mealTypeCalories = meals
                    .filter((meal) => meal.mealType === mealType)
                    .reduce((sum, meal) => sum + (meal.calories || 0), 0)

                  return (
                    <div key={mealType} className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="capitalize">{mealType}</span>
                        <span className="text-muted-foreground">
                          {mealTypeCalories} cal ({mealTypeCount}{' '}
                          {mealTypeCount === 1 ? 'meal' : 'meals'})
                        </span>
                      </div>
                      <Progress
                        value={
                          progress.caloriesConsumed > 0
                            ? (mealTypeCalories / progress.caloriesConsumed) * 100
                            : 0
                        }
                        className="h-1"
                      />
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            {/* Water Intake Tracker */}
          </div>
        </div>
      </main>

      {/* Meal Form Modal */}
      <MealFormModal
        isOpen={mealModalOpen}
        onClose={() => setMealModalOpen(false)}
        onSave={handleMealSaved}
        meal={selectedMeal}
      />

      {/* Confirm Delete Dialog */}
      <ConfirmDialog
        isOpen={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDeleteMeal}
        title="Delete Meal"
        description="Are you sure you want to delete this meal? This action cannot be undone."
        confirmText={deleteLoading ? 'Deleting...' : 'Delete'}
        cancelText="Cancel"
      />
    </div>
  )
}
