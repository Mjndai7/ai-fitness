/* eslint-disable unicorn/filename-case */
import { useState, useEffect } from 'react'

type Exercise = {
  id: number
  name: string
  description: string
  duration: number
  caloriesBurned: number
}

export default function ExerciseTypes() {
  const [exercises, setExercises] = useState<Exercise[]>([])

  useEffect(() => {
    // Simulating API fetch
    const fetchExercises = async () => {
      // Replace this with actual API call
      const response = await fetch('/api/exercises')
      const data = await response.json()
      setExercises(data)
    }

    fetchExercises()
  }, [])

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {exercises.map((exercise) => (
        <div key={exercise.id} className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold">{exercise.name}</h3>
          <p className="text-sm text-gray-600 mt-1">{exercise.description}</p>
          <div className="mt-2 flex justify-between text-sm text-gray-500">
            <span>{exercise.duration} minutes</span>
            <span>{exercise.caloriesBurned} calories</span>
          </div>
        </div>
      ))}
    </div>
  )
}
