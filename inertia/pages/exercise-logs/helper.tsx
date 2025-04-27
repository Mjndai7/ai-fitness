import { router, useForm } from '@inertiajs/react'
import { ExerciseLog } from '~/types/exercise_logs'

export const createExerciseLog = (values: Partial<ExerciseLog>) => {
  router.post('/exercise_logs', values)
}

export const updateExerciseLog = (id: number, values: Partial<ExerciseLog>) => {
  router.put(`/exercise_logs/${id}`, values)
}

export const deleteExerciseLog = (id: number) => {
  router.delete(`/exercise_logs/${id}`)
}
