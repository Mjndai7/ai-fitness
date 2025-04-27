import React from 'react'

interface ChartCardProps {
  label: string
  actual: number
  target: number
}

const ChartCard: React.FC<ChartCardProps> = ({ label, actual, target }) => {
  const percent = (actual / target) * 100

  return (
    <div className="border p-4 rounded shadow-sm bg-white">
      <h3 className="text-lg font-semibold mb-2">{label}</h3>
      <p className="text-sm text-gray-500">Target: {target}</p>
      <p className="text-sm text-gray-500">Current: {actual}</p>
      <div className="w-full bg-gray-200 h-3 rounded mt-2">
        <div
          className="bg-green-500 h-full rounded"
          style={{ width: `${Math.min(percent, 100)}%` }}
        />
      </div>
    </div>
  )
}

export default ChartCard
