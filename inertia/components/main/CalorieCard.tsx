import React from 'react';
import { Flame, Clock, Utensils } from 'lucide-react';

interface Metric {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
  description?: string;
}

interface CalorieCardProps {
  metrics: Metric[];
}

export function CalorieCard({ metrics }: CalorieCardProps) {
  const totalCalories = metrics[0].value;
  const consumedCalories = metrics[1].value;
  const burnedCalories = metrics[2].value;
  const remainingCalories = totalCalories - consumedCalories + burnedCalories;

  return (
    <div className="w-full flex justify-between">
      <div className="flex  justify-center items-center">
        <div className="relative">
          <svg className="h-32 w-32 rotate-[-90deg]">
            <circle
              className="stroke-gray-200"
              fill="none"
              strokeWidth="8"
              r="56"
              cx="64"
              cy="64"
            />
            <circle
              className="stroke-orange-500"
              fill="none"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={352}
              strokeDashoffset={352 * (1 - remainingCalories / totalCalories)}
              r="56"
              cx="64"
              cy="64"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-orange-500">{remainingCalories}</span>
            <span className="text-sm text-gray-500">Remaining</span>
          </div>
        </div>
      </div>
      <div className="space-y-2">
        {metrics.map((metric) => (
          <div key={metric.label} className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                {metric.icon}
              </div>
              <div>
                <span className="text-sm font-medium text-gray-700">{metric.label}</span>
                <p className="text-xs text-gray-500">{metric.description}</p>
              </div>
            </div>
            <span className={`font-bold ${metric.color}`}>{metric.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

