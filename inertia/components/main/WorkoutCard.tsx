import React from 'react';
import { Area, AreaChart, ResponsiveContainer } from 'recharts';

interface WorkoutCardProps {
  value: string;
  chartData: { name: string; value: number }[];
}

export function WorkoutCard({ value, chartData }: WorkoutCardProps) {
  return (
    <div>
      <div className="text-2xl font-bold mb-4 text-blue-500">{value}</div>
      <div className="h-[100px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <Area type="monotone" dataKey="value" stroke="#3b82f6" fill="rgba(59, 130, 246, 0.2)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

