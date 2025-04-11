export type MealType = "breakfast" | "lunch" | "dinner" | "snack"

export interface Macros {
  protein: number
  carbs: number
  fat: number
}

export interface MealEntry {
  id: string
  type: MealType
  name: string
  calories: number
  cost: number
  macros: Macros
  eaten: boolean
  timestamp: string
  details?: string
}

export interface ExerciseEntry {
  id: string
  name: string
  type: string
  duration: number // in minutes
  intensity: "low" | "medium" | "high"
  caloriesBurned: number
  completed: boolean
  timestamp: string
}

export interface DailyProgress {
  caloriesConsumed: number
  caloriesTarget: number
  caloriesBurned: number
  macros: Macros
  macrosTarget: Macros
}

export interface Challenge {
  id: number
  name: string | null
  details: string | null
  preferredExercise: string
  bodyPart: string | null
  duration: number | null
  scheduledDay: string | null
  scheduledTime: string | null
  createdAt: string
  updatedAt: string
}
