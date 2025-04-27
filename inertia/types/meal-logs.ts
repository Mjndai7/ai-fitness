export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack'

export interface MealLog {
  id: number
  userId: number
  dietId: number
  goalId: number
  date: string
  foodName: string
  mealType: MealType
  portionSize: string
  calories: number
  proteins: number
  carbs: number
  fats: number
  fiber: number
  vitaminA: number
  vitaminC: number
  calcium: number
  iron: number
  createdAt: string
  updatedAt: string
}
