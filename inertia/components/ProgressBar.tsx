import React from 'react'

interface ProgressBarProps {
  label: string
  percent: number
}

const ProgressBar: React.FC<ProgressBarProps> = ({ label, percent }) => {
  return (
    <div>
      <div className="flex justify-between text-sm font-medium">
        <span>{label}</span>
        <span>{Math.round(percent)}%</span>
      </div>
      <div className="w-full bg-gray-200 h-4 rounded overflow-hidden mt-1">
        <div className="bg-blue-500 h-full" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}

export default ProgressBar
