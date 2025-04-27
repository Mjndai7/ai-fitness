import React from 'react'
import { useForm } from '@inertiajs/react'

interface FilterFormProps {
  userId: number
}

const FilterForm: React.FC<FilterFormProps> = ({ userId }) => {
  const { data, setData, get } = useForm({
    period: 'day',
    date: new Date().toISOString().split('T')[0],
    user_id: userId,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setData(e.target.name as 'period' | 'user_id' | 'date', e.target.value)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    get('/analytics')
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4">
      <select
        name="period"
        value={data.period}
        onChange={handleChange}
        className="p-2 border rounded"
      >
        <option value="day">Day</option>
        <option value="week">Week</option>
        <option value="month">Month</option>
      </select>

      <input
        type="date"
        name="date"
        value={data.date}
        onChange={handleChange}
        className="p-2 border rounded"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
      >
        Apply
      </button>
    </form>
  )
}

export default FilterForm
