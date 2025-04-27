export type PlanType = 'meal' | 'exercise'

export interface Plan {
  id: number
  type: 'meal' | 'exercise'
  name: string
  details?: string
  duration: number
  hasHealthIssues?: boolean
  healthIssuesDetails?: string
  dietId?: number
  allergyId?: number
  goalId?: number
  challengeId?: number
  mealLogId?: number
  exerciseLogId?: number
  createdAt: string
  updatedAt: string
}

export interface PlanFormValues extends Omit<Plan, 'id' | 'createdAt' | 'updatedAt'> {}