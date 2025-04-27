import { useForm } from '@inertiajs/react'
import AuthLayout from '~/layouts/auth'

interface AnalyzeExerciseLogsProps {
  plan: any
  exerciseLogs: any[]
  totalCaloriesBurnt: number
  totalDuration: number
  targetCaloriesBurnt: number
  progress: { caloriesBurnt: number }
  recommendations: string[]
  errors?: { message: string; detail?: string }
}

export default function AnalyzeExerciseLogsPage({
  plan,
  exerciseLogs,
  totalCaloriesBurnt,
  totalDuration,
  targetCaloriesBurnt,
  progress,
  recommendations,
  errors,
}: AnalyzeExerciseLogsProps) {
  if (errors) {
    return (
      <div className="text-red-500">
        <p>{errors.message}</p>
        {errors.detail && <p>{errors.detail}</p>}
      </div>
    )
  }

  return (
    <AuthLayout>
      <div className="space-y-6 mx-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold">Exercise Log Analysis</h1>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-semibold mb-2">Plan: {plan?.name || 'Unnamed Plan'}</h2>
          <p>Target Caloric Deficit: {targetCaloriesBurnt} kcal</p>
          <p>Total Calories Burnt: {totalCaloriesBurnt} kcal</p>
          <p>Total Exercise Duration: {totalDuration} minutes</p>
          <p>Progress: {progress.caloriesBurnt.toFixed(2)}%</p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-semibold mb-2">Today's Exercise Logs</h2>
          {exerciseLogs.length > 0 ? (
            <ul className="list-disc pl-5">
              {exerciseLogs.map((log) => (
                <li key={log.id}>
                  {log.name || log.challenge?.name || 'Unnamed Exercise'} - {log.caloriesBurnt} kcal
                  burnt - {log.durationMinutes} minutes
                </li>
              ))}
            </ul>
          ) : (
            <p>No exercise logs found for today.</p>
          )}
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-semibold mb-2">Recommendations</h2>
          <ul className="list-disc pl-5">
            {recommendations.map((rec, index) => (
              <li key={index}>{rec}</li>
            ))}
          </ul>
        </div>
      </div>
    </AuthLayout>
  )
}
