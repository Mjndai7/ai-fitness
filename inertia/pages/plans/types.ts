export interface Plan {
  [x: string]: ReactNode;
  id: number;
  userId: number;
  profileId: number;
  name: string;
  type: 'meal' | 'exercise';
  createdAt: string;
  updatedAt: string;
  profile?: Profile;
  diet?: Diet;
  allergy?: Allergy;
  goal?: Goal;
  challenge?: Challenge;
  mealLog?: MealLog[];
}

export interface Profile {
  id: number;
  name: string;
}
export interface Diet {
  id: number;
  name: string;
  carbs?: number;
  fats?: number;
  proteins?: number;
}
export interface Goal {
  id: number;
  name: string;
  targetCaloricIntake?: number;
  targetCaloricDeficit?: number;
}
export interface Challenge {
  id: number;
  name: string;
}
export interface MealLog {
  name: string;
  id: number;
  calories: number;
  carbs: number;
  fats: number;
  proteins: number;
}
export interface ExerciseLog {
  id: number;
  caloriesBurnt: number;
  durationMinutes: number;
}
export interface PlanFormData {
  name: string;
  type: 'meal' | 'exercise';
  profileId: number;
  dietId?: number;
  allergyId?: number;
  goalId?: number;
  challengeId?: number;
}
export interface PlanUpdateFormData {
  name?: string;
  type?: 'meal' | 'exercise';
  profileId?: number;
  dietId?: number;
  allergyId?: number;
  goalId?: number;
  challengeId?: number;
}
  
export type AllergyType =
  | 'none'
  | 'dairy'
  | 'eggs'
  | 'nuts'
  | 'soy'
  | 'wheat'
  | 'shellfish'
  | 'gluten'
  | 'lactose'

export interface Allergy {
  id: number
  foodAllergiesIntolerances: AllergyType
  createdAt: string
  updatedAt: string
}
