import React from 'react'
import { Apple, Beef, DropletIcon } from 'lucide-react'
import { Progress } from "~/components/ui/progress"

interface MacroCardProps {
  totalNutrients: {
    carbs: number
    protein: number
    fats: number
  }
}

export function MacroCard({ totalNutrients }: MacroCardProps) {
  const metrics = [
    {
      icon: <Apple className="h-4 w-4" />,
      label: 'Carbs',
      value: totalNutrients.carbs,
      color: 'bg-blue-500',
      max: 300, // Example maximum value
    },
    {
      icon: <Beef className="h-4 w-4" />,
      label: 'Protein',
      value: totalNutrients.protein,
      color: 'bg-red-500',
      max: 150, // Example maximum value
    },
    {
      icon: <DropletIcon className="h-4 w-4" />,
      label: 'Fats',
      value: totalNutrients.fats,
      color: 'bg-yellow-500',
      max: 75, // Example maximum value
    },
  ]

  return (
    <div className="space-y-4">
      {metrics.map((metric) => (
        <div key={metric.label}>
          <div className="flex justify-between items-center mb-1">
            <div className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100">
                {metric.icon}
              </div>
              <span className="text-sm font-medium text-gray-700">{metric.label}</span>
            </div>
            <span className="text-sm font-bold text-gray-700">
              {metric.value.toFixed(1)}g
            </span>
          </div>
          <Progress value={(metric.value / metric.max) * 100} className="h-2" />
        </div>
      ))}
    </div>
  )
}

