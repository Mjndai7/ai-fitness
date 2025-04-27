import React from 'react'
import { ExerciseAnalyzeProps } from '~/types/exercise_logs'
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts'

const Analyze: React.FC<ExerciseAnalyzeProps> = ({
  goal,
  challenge,
  exerciseLogs,
  totalCaloriesBurnt,
  totalDuration,
  targetCaloriesBurnt,
  progress,
  recommendations,
  errors,
}) => {
  const data = exerciseLogs.map((log) => ({
    name: log.name,
    calories: log.caloriesBurnt,
    duration: log.durationMinutes,
  }))

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Daily Exercise Analysis</h1>
      {errors?.message && <p className="text-red-600 mb-2">{errors.message}</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 border rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-2">Caloric Burn Progress</h2>
          <CircularProgressbar
            value={progress.caloriesBurnt}
            text={`${Math.round(progress.caloriesBurnt)}%`}
            styles={buildStyles({
              textColor: '#000',
              pathColor: '#3b82f6',
              trailColor: '#d1d5db',
            })}
          />
        </div>

        <div className="p-4 border rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-2">Burn & Duration Breakdown</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={data}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="calories" fill="#60a5fa" />
              <Bar dataKey="duration" fill="#34d399" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-6">
        <h2 className="text-lg font-semibold mb-2">Summary</h2>
        <p>
          Total Calories Burnt: <strong>{totalCaloriesBurnt}</strong>
        </p>
        <p>
          Total Duration: <strong>{totalDuration} minutes</strong>
        </p>
        <p>
          Target Calories: <strong>{targetCaloriesBurnt}</strong>
        </p>
      </div>

      <div className="mt-6">
        <h2 className="text-lg font-semibold mb-2">Recommendations</h2>
        <ul className="list-disc list-inside">
          {recommendations.map((rec, idx) => (
            <li key={idx}>{rec}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Analyze
