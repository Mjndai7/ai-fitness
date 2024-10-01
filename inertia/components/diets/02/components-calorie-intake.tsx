import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card'

// CircularProgress component
const CircularProgress = ({ value, percentage }) => {
  const radius = 50 // radius of the circle
  const normalizedRadius = radius - 8 // adjust for stroke width
  const circumference = normalizedRadius * 2 * Math.PI // calculate circumference
  const strokeDashoffset = circumference - (value / 100) * circumference // calculate offset

  return (
    <svg height={radius * 2} width={radius * 2}>
      <circle
        stroke="white"
        fill="transparent"
        strokeWidth={8}
        r={normalizedRadius}
        cx={radius}
        cy={radius}
      />
      <circle
        stroke="orange"
        fill="transparent"
        strokeWidth={8}
        r={normalizedRadius}
        cx={radius}
        cy={radius}
        strokeDasharray={circumference}
        strokeDashoffset={strokeDashoffset}
        style={{ transition: 'stroke-dashoffset 0.5s ease-in-out' }} // smooth transition
      />
      {/* Add the percentage text */}
      <text
        x={radius}
        y={radius}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="white"
        fontSize="20" // Adjust font size as needed
      >
        {Math.round(percentage)}%
      </text>
    </svg>
  )
}

export function CalorieIntake({ caloriesConsumed, calorieGoal }) {
  const percentage = (caloriesConsumed / calorieGoal) * 100

  return (
    <Card className="text-white w-full bg-gradient-to-br from-orange-400 to-pink-500">
      <CardHeader className="flex items-center">
        <CardTitle className="text-3xl font-bold flex items-center justify-center text-center text-white">
          Calorie Intake
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center font-semibold">
        <CircularProgress value={percentage} percentage={percentage} />
        <CardDescription className="text-2xl font-bold flex items-center text-center text-white">
          {caloriesConsumed} / {calorieGoal} kcal
        </CardDescription>
      </CardContent>
    </Card>
  )
}
