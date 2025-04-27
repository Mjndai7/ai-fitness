import React from 'react'
import type { DailyData } from '~/types/analytics'

export default function DailyBreakdown({ data }: { data: DailyData[] }) {
  return (
    <div className="bg-white shadow p-4 rounded-lg">
      <h2 className="text-xl font-semibold mb-4">Daily Breakdown</h2>
      <ul className="divide-y divide-gray-200">
        {data.map((day) => (
          <li key={day.date} className="py-2 flex justify-between">
            <span>{day.date}</span>
            <span>Consumed: {day.caloriesConsumed} kcal</span>
            <span>Burnt: {day.caloriesBurnt} kcal</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
