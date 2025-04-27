import React from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from 'recharts'
import { DailyBreakdownEntry } from '~/types/analytics'

interface Props {
  data: DailyBreakdownEntry[]
}

const BreakdownChart: React.FC<Props> = ({ data }) => (
  <div className="w-full h-64 bg-white p-4 rounded-2xl shadow-sm">
    <h2 className="text-lg font-semibold mb-2">Daily Caloric Breakdown</h2>
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="caloriesConsumed" stroke="#34d399" name="Consumed" />
        <Line type="monotone" dataKey="caloriesBurnt" stroke="#60a5fa" name="Burnt" />
      </LineChart>
    </ResponsiveContainer>
  </div>
)

export default BreakdownChart
