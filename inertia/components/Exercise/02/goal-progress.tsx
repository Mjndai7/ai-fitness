import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'
import { Progress } from '~/components/ui/progress'
import { Trophy, Target } from 'lucide-react'

interface Goal {
  id: number
  name: string
  target: number
  unit: string
  progress: number
  color: string
  startDate: Date
  endDate: Date
  logs: Log[]
}

interface Log {
  id: number
  date: Date
  value: number
  notes: string
}

interface GoalProgressDisplayProps {
  goals: Goal[]
}

export function GoalProgressDisplay({ goals }: GoalProgressDisplayProps) {
  const completedGoals = goals.filter(goal => goal.progress >= 100)

  const calculateFinalProgress = (goal: Goal) => {
    const latestLog = goal.logs[goal.logs.length - 1]
    return latestLog ? Math.min((latestLog.value / goal.target) * 100, 100) : 100
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-2xl bg-[#f4f5f5ff] p-3 rounded-xl font-bold text-gray-500 flex items-center">
          <Trophy className="mr-2 h-6 w-6 text-yellow-500" />
          Completed Goals
        </CardTitle>
      </CardHeader>
      <CardContent>
        {completedGoals.length === 0 ? (
          <div className="flex items-center justify-center h-32 text-gray-500">
            No completed goals yet. Keep working towards your targets!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {completedGoals.map((goal) => (
              <Card key={goal.id} className="overflow-hidden">
                <CardHeader className="p-4">
                  <CardTitle className="text-lg flex items-center">
                    <Target className="mr-2 h-5 w-5" />
                    {goal.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="flex justify-center">
                    <div className="relative h-32 w-32">
                      <svg className="h-full w-full" viewBox="0 0 100 100">
                        <circle
                          className="text-gray-200 stroke-current"
                          strokeWidth="8"
                          cx="50"
                          cy="50"
                          r="40"
                          fill="transparent"
                        />
                        <circle
                          className={`${goal.color} stroke-current`}
                          strokeWidth="8"
                          strokeLinecap="round"
                          cx="50"
                          cy="50"
                          r="40"
                          fill="transparent"
                          strokeDasharray={`${calculateFinalProgress(goal) * 2.51} 251`}
                          transform="rotate(-90 50 50)"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-2xl font-bold">{Math.round(calculateFinalProgress(goal))}%</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 text-center">
                    <p className="text-sm font-medium">
                      Target: {goal.target} {goal.unit}
                    </p>
                    <p className="text-sm text-gray-500">
                      Achieved: {goal.logs[goal.logs.length - 1]?.value.toFixed(2)} {goal.unit}
                    </p>
                    <p className="text-xs text-gray-400 mt-2">
                      Completed on: {goal.logs[goal.logs.length - 1]?.date.toLocaleDateString()}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}