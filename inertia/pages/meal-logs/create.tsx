import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { router } from '@inertiajs/react'
import { InputField, SelectField } from '~/components/meal-log-form'
import { MealLogFormData, mealLogSchema } from './mealLogSchema'
import { PageProps } from '~/types/analyticstype'
import { Diet } from '../plans/types'
import AuthLayout from '~/layouts/auth'

type Props = PageProps<{
  diets: Diet[]
  goals: { id: number; dietId: number; label: string }[]
}>

export default function CreateMealLog({ diets, goals }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MealLogFormData>({
    resolver: zodResolver(mealLogSchema),
  })

  const onSubmit = (formData: { date: string | number | Date }) => {
    // Convert date to a Date object if present
    const dateValue = formData.date ? new Date(formData.date) : undefined

    // Handle number fields
    const numberFields = ['calories', 'proteins', 'carbs', 'fats', 'dietId', 'goalId']
    const dataToSend: Record<string, any> = { ...formData }

    numberFields.forEach((field) => {
      if (dataToSend[field] === null || dataToSend[field] === undefined) {
        delete dataToSend[field] // Remove if null/undefined
      } else {
        dataToSend[field] = Number(dataToSend[field]) // Convert to number
      }
    })

    // Log data for debugging
    console.log('Data being sent:', dataToSend)

    // Submit to server
    router.post('/meal-logs', dataToSend, {
      onError: (errors) => {
        console.log('Server errors:', errors)
      },
      onSuccess: () => {
        console.log('Form submitted successfully!')
      },
    })
  }

  return (
    <AuthLayout>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-xl mx-auto my-4 space-y-4 p-4 bg-white shadow rounded"
      >
        <h1 className="text-xl font-semibold mb-4">Log your Meal</h1>
        <InputField label="Date" type="date" {...register('date')} error={errors.date?.message} />

        <InputField label="Food Name" {...register('foodName')} error={errors.foodName?.message} />

        <SelectField
          label="Meal Type"
          options={[
            { label: 'Breakfast', value: 'breakfast' },
            { label: 'Lunch', value: 'lunch' },
            { label: 'Dinner', value: 'dinner' },
            { label: 'Snack', value: 'snack' },
          ]}
          {...register('mealType')}
          error={errors.mealType?.message}
        />

        <InputField
          label="Portion Size"
          {...register('portionSize')}
          error={errors.portionSize?.message}
        />

        <SelectField
          label="Diet"
          options={diets.map((d: { name: any; id: any }) => ({ label: d.name, value: d.id }))}
          {...register('dietId')}
          error={errors.dietId?.message}
        />

        <SelectField
          label="Goal"
          options={goals.map((g: { label: any; id: any }) => ({ label: g.label, value: g.id }))}
          {...register('goalId')}
          error={errors.goalId?.message}
        />

        {[
          'calories',
          'proteins',
          'carbs',
          'fats',
          'fiber',
          'vitaminA',
          'vitaminC',
          'calcium',
          'iron',
        ].map((field) => (
          <InputField
            key={field}
            label={field.charAt(0).toUpperCase() + field.slice(1)}
            type="number"
            step="any"
            {...register(field as keyof MealLogFormData)}
            error={errors[field as keyof MealLogFormData]?.message}
          />
        ))}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
        >
          Submit
        </button>
      </form>
    </AuthLayout>
  )
}
