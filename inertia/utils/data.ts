import type { MealEntry, ExerciseEntry, DailyProgress } from "./types"

export const mockMeals: MealEntry[] = [
  {
    id: "1",
    type: "breakfast",
    name: "Oatmeal with Berries",
    calories: 350,
    cost: 4.5,
    macros: {
      protein: 12,
      carbs: 58,
      fat: 8,
    },
    eaten: true,
    timestamp: "2024-03-10T08:00:00Z",
  },
  {
    id: "2",
    type: "breakfast",
    name: "Greek Yogurt Parfait",
    calories: 280,
    cost: 5.0,
    macros: {
      protein: 15,
      carbs: 42,
      fat: 6,
    },
    eaten: false,
    timestamp: "2024-03-10T08:30:00Z",
  },
  {
    id: "3",
    type: "lunch",
    name: "Quinoa Buddha Bowl",
    calories: 450,
    cost: 12.0,
    macros: {
      protein: 18,
      carbs: 65,
      fat: 15,
    },
    eaten: true,
    timestamp: "2024-03-10T12:00:00Z",
  },
  {
    id: "4",
    type: "dinner",
    name: "Grilled Salmon with Vegetables",
    calories: 520,
    cost: 15.0,
    macros: {
      protein: 42,
      carbs: 25,
      fat: 28,
    },
    eaten: false,
    timestamp: "2024-03-10T18:00:00Z",
  },
]

export const mockExercises: ExerciseEntry[] = [
  {
    id: "1",
    name: "Morning Run",
    type: "cardio",
    duration: 30,
    intensity: "medium",
    caloriesBurned: 300,
    completed: true,
    timestamp: "2024-03-10T07:00:00Z",
  },
  {
    id: "2",
    name: "Strength Training",
    type: "strength",
    duration: 45,
    intensity: "high",
    caloriesBurned: 250,
    completed: false,
    timestamp: "2024-03-10T16:00:00Z",
  },
  {
    id: "3",
    name: "Evening Yoga",
    type: "flexibility",
    duration: 60,
    intensity: "low",
    caloriesBurned: 150,
    completed: false,
    timestamp: "2024-03-10T19:00:00Z",
  },
]

export const mockDailyProgress: DailyProgress = {
  caloriesConsumed: 1600,
  caloriesTarget: 2000,
  caloriesBurned: 450,
  macros: {
    protein: 87,
    carbs: 190,
    fat: 57,
  },
  macrosTarget: {
    protein: 150,
    carbs: 250,
    fat: 70,
  },
}

