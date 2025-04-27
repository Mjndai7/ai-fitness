import React, { useState } from 'react'
import { ExerciseLog } from '~/types/exercise_logs'
import { deleteExerciseLog } from './helper'
import AuthLayout from '~/layouts/auth'

interface Props {
  exerciseLogs: {
    data: ExerciseLog[]
    meta: {
      current_page: number
      last_page: number
      total: number
      per_page: number
    }
    links: {
      first: string | null
      last: string | null
      next: string | null
      prev: string | null
    }
  }
}

const Index: React.FC<Props> = ({ exerciseLogs }) => {
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  const filteredLogs = exerciseLogs.data.filter((log) => {
    const logDate = new Date(log.date)
    const start = startDate ? new Date(startDate) : null
    const end = endDate ? new Date(endDate) : null

    return (!start || logDate >= start) && (!end || logDate <= end)
  })

  return (
    <AuthLayout>
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Exercise Logs</h1>

        {/* Date Filters */}
        <div className="flex gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium mb-1">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="border rounded px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="border rounded px-3 py-2"
            />
          </div>
        </div>

        <table className="w-full border text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2">Date</th>
              <th className="p-2">Name</th>
              <th className="p-2">Duration</th>
              <th className="p-2">Calories</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.length > 0 ? (
              filteredLogs.map((log) => (
                <tr key={log.id} className="text-center border-t">
                  <td className="p-2">{log.date}</td>
                  <td className="p-2">{log.name}</td>
                  <td className="p-2">{log.durationMinutes} min</td>
                  <td className="p-2">{log.caloriesBurnt}</td>
                  <td className="p-2 space-x-2">
                    <a href={`/exercise_logs/${log.id}`} className="text-blue-600">
                      View
                    </a>
                    <button onClick={() => deleteExerciseLog(log.id)} className="text-red-600">
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="text-center p-4 text-gray-500">
                  No logs found for the selected date range.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination Info (optional UI enhancement) */}
        <div className="mt-4 text-sm text-gray-600">
          Page {exerciseLogs.meta.current_page} of {exerciseLogs.meta.last_page}
        </div>
      </div>
    </AuthLayout>
  )
}

export default Index
