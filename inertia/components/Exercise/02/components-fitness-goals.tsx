/* eslint-disable unicorn/filename-case */
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'

const goals = [
  { name: 'Run 5K', progress: 60, color: 'text-[#fb923cff]' },
  { name: '20 Push-ups', progress: 40, color: 'text-[#b977f8ff]' },
  { name: 'Yoga 3x/week', progress: 75, color: 'text-[#06b6d4ff]' },
]

export function FitnessGoals() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-2xl bg-[#f4f5f5ff] p-3 rounded-xl font-bold text-gray-500">Fitness Goals</CardTitle>
      </CardHeader>
      <CardContent className="flex justify-around">
        {goals.map((goal, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="relative h-24 w-24">
              <svg className="h-full w-full" viewBox="0 0 100 100">
                <circle
                  className="text-muted-foreground stroke-current"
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
                  strokeDasharray={`${goal.progress * 2.51} 251`}
                  transform="rotate(-90 50 50)"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold">{goal.progress}%</span>
              </div>
            </div>
            <span className="mt-2 text-sm font-medium">{goal.name}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
