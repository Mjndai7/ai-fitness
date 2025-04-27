import { Head, router } from '@inertiajs/react'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '~/components/ui/button'
import { InputField, SelectField } from '~/components/meal-log-form'
import { PageProps } from '@inertiajs/inertia/types/types'
import { Challenge, Goal } from '~/types/exercise_logs'
import AuthLayout from '~/layouts/auth'

const exerciseLogSchema = z.object({
  date: z.string().min(1, 'Date is required'),
  durationMinutes: z.coerce.number().min(1, 'Duration is required'),
  caloriesBurnt: z.coerce.number().min(0, 'Calories burnt is required'),
  challengeId: z.string().min(1, 'Challenge is required'),
  goalId: z.string().min(1, 'Goal is required'),
})

type ExerciseLogFormData = z.infer<typeof exerciseLogSchema>

interface CreateProps extends PageProps {
  challenges: Challenge[]
  goals: Goal[]
}

export default function Create({ challenges, goals }: CreateProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ExerciseLogFormData>({
    resolver: zodResolver(exerciseLogSchema),
  })

  const onSubmit = (data: ExerciseLogFormData) => {
    router.post('/exercise-logs', data)
  }

  return (
    <AuthLayout>
      <Head title="Create Exercise Log" />
      <div className="max-w-2xl mx-auto space-y-6 p-4">
        <h1 className="text-2xl font-semibold">Log Exercise</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <InputField label="Date" type="date" {...register('date')} error={errors.date?.message} />

          <InputField
            label="Duration (minutes)"
            type="number"
            {...register('durationMinutes')}
            error={errors.durationMinutes?.message}
          />

          <InputField
            label="Calories Burnt"
            type="number"
            {...register('caloriesBurnt')}
            error={errors.caloriesBurnt?.message}
          />

          <SelectField
            label="Challenge"
            options={challenges.map((c) => ({ label: c.name, value: c.id.toString() }))}
            {...register('challengeId')}
            error={errors.challengeId?.message}
          />

          <SelectField
            label="Goal"
            options={goals.map((g) => ({
              label: g.title ?? `Goal #${g.id}`,
              value: g.id.toString(),
            }))}
            {...register('goalId')}
            error={errors.goalId?.message}
          />

          <Button type="submit" disabled={isSubmitting}>
            Save Log
          </Button>
        </form>
      </div>
    </AuthLayout>
  )
}
