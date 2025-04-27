import React from 'react'

export const ProgressChart = ({ label, percent }: { label: string; percent: number }) => {
  const percentClamped = Math.min(100, Math.max(0, percent))

  return (
    <div>
      <p className="mb-1 font-medium">
        {label}: {percentClamped.toFixed(0)}%
      </p>
      <div className="w-full bg-gray-200 rounded h-4 overflow-hidden">
        <div className="bg-blue-500 h-4" style={{ width: `${percentClamped}%` }}></div>
      </div>
    </div>
  )
}
