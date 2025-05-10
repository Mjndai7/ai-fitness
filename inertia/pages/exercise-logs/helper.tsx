import { router, useForm } from '@inertiajs/react'
import { ExerciseLog } from '~/types/exercise_logs'

export const createExerciseLog = (values: Partial<ExerciseLog>) => {
  router.post('/exercise-logs', values)
}

export const updateExerciseLog = (id: number, values: Partial<ExerciseLog>) => {
  router.put(`/exercise-logs/${id}`, values)
}

export const deleteExerciseLog = (id: number) => {
  router.delete(`/exercise-logs/${id}`)
}
