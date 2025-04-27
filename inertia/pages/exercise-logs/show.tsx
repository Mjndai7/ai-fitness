import React from 'react'
import AuthLayout from '~/layouts/auth'
import { ExerciseLog } from '~/types/exercise_logs'

interface Props {
  exerciseLog: ExerciseLog
}

const Show: React.FC<Props> = ({ exerciseLog }) => {
  return (
    <AuthLayout>
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Exercise Log Details</h1>
        <ul className="space-y-2">
          <li>
            <strong>Name:</strong> {exerciseLog.name}
          </li>
          <li>
            <strong>Date:</strong> {exerciseLog.date}
          </li>
          <li>
            <strong>Duration:</strong> {exerciseLog.durationMinutes} minutes
          </li>
          <li>
            <strong>Calories Burnt:</strong> {exerciseLog.caloriesBurnt}
          </li>
          {exerciseLog.goal && (
            <li>
              <strong>Goal:</strong> {exerciseLog.goal.title}
            </li>
          )}
          {exerciseLog.challenge && (
            <li>
              <strong>Challenge:</strong> {exerciseLog.challenge.name}
            </li>
          )}
        </ul>
      </div>
    </AuthLayout>
  )
}

export default Show
