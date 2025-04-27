import React from 'react'

interface Props {
  title: string
  value: number
}

const AnalyticsCard: React.FC<Props> = ({ title, value }) => (
  <div className="bg-white p-4 rounded-2xl shadow-sm text-center space-y-2">
    <h2 className="text-lg font-semibold">{title}</h2>
    <p className="text-xl font-bold">{value}</p>
  </div>
)

export default AnalyticsCard
