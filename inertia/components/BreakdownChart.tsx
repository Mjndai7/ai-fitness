'use client'

import React from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

interface BreakdownData {
  date: string
  caloriesConsumed: number
  caloriesBurnt: number
}

const BreakdownChart: React.FC<{ data: BreakdownData[] }> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="date" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip />
        <Legend />
        <Line
          type="monotone"
          dataKey="caloriesConsumed"
          stroke="#10b981" // Tailwind emerald-500
          strokeWidth={2}
          dot={{ r: 3 }}
          name="Calories Consumed"
        />
        <Line
          type="monotone"
          dataKey="caloriesBurnt"
          stroke="#ef4444" // Tailwind rose-500
          strokeWidth={2}
          dot={{ r: 3 }}
          name="Calories Burnt"
        />
      </LineChart>
    </ResponsiveContainer>
  )
}

export default BreakdownChart
