export interface Macros {
  proteins: number
  carbs: number
  fats: number
}

export interface Diet {
  time(time: any): number
  id: number
  name: string
  details?: string
  mealType?: string
  day?: string
  calories?: number
  fats?: number
  proteins?: number
  carbs?: number
  nutritionChallenge?: string
  dietaryPreference?: string
  waterIntake?: number
  createdAt: string
  updatedAt: string
}

export interface PaginatedDiets {
  data: Diet[]
  meta?: {
    total?: number
    per_page?: number
    current_page?: number
    last_page?: number
    first_page?: number
    first_page_url?: string
    last_page_url?: string
    next_page_url?: string | null
    previous_page_url?: string | null
  }
}

export interface DietFormData {
  name?: string;
  details?: string;
  mealType?: string;
  day?: string;
  calories?: number;
  fats?: number;
  proteins?: number;
  carbs?: number;
  nutritionChallenge?: string;
  dietaryPreference?: string;
  waterIntake?: number;
}

