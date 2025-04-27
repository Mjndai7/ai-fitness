import React from 'react'
import { useForm } from '@inertiajs/react'
import { ExerciseLog } from '~/types/exercise_logs'

interface FormProps {
  initialData?: Partial<ExerciseLog>
  onSubmit: (values: Partial<ExerciseLog>) => void
  isEdit?: boolean
}

const Form: React.FC<FormProps> = ({ initialData = {}, onSubmit, isEdit = false }) => {
  const { data, setData, post, put, processing, errors } = useForm<Partial<ExerciseLog>>({
    name: initialData.name || '',
    durationMinutes: initialData.durationMinutes || 0,
    caloriesBurnt: initialData.caloriesBurnt || 0,
    date: initialData.date || '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(data)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4">
      <input
        type="text"
        placeholder="Exercise Name"
        value={data.name}
        onChange={(e) => setData('name', e.target.value)}
        className="w-full border rounded px-3 py-2"
      />
      <input
        type="number"
        placeholder="Duration (minutes)"
        value={data.durationMinutes}
        onChange={(e) => setData('durationMinutes', Number(e.target.value))}
        className="w-full border rounded px-3 py-2"
      />
      <input
        type="number"
        placeholder="Calories Burnt"
        value={data.caloriesBurnt}
        onChange={(e) => setData('caloriesBurnt', Number(e.target.value))}
        className="w-full border rounded px-3 py-2"
      />
      <input
        type="date"
        value={data.date}
        onChange={(e) => setData('date', e.target.value)}
        className="w-full border rounded px-3 py-2"
      />
      <button
        type="submit"
        disabled={processing}
        className="bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700"
      >
        {isEdit ? 'Update' : 'Create'} Log
      </button>
    </form>
  )
}
