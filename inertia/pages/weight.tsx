import { Head } from '@inertiajs/react'
import { useState, useEffect } from 'react'
import { FitnessGoals } from '~/components/Exercise/02/components-fitness-goals'
import AuthLayout from '~/layouts/auth'
import ExerciseScheduler from '~/components/Exercise/02/ExerciseSchedule'
import { format, addDays } from 'date-fns'
import axios from 'axios'
import { toast } from '~/components/ui/use-toast'

const API_BASE_URL = 'http://157.230.2.122:3333/api/v1/challenges'

type Exercise = {
  id: string
  type: "cardio" | "strength"
  name: string
  duration?: number
  calories?: number
  sets?: number
  reps?: number
  weight?: number
  date: Date
  completed: boolean
  bodyPart?: string
  caloriesPerMinute?: number
}

export default function Exercise({ user }: { user: { id: number; firstName: string } }) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [exercises, setExercises] = useState<Exercise[]>([])

  useEffect(() => {
    fetchExercises()
  }, [currentDate])

  const fetchExercises = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}`, {
        params: {
          scheduledDay: format(currentDate, 'yyyy-MM-dd'),
        },
      })
      const challenges = response.data.data
      setExercises(challenges.map((challenge: any) => ({
        id: challenge.id,
        type: challenge.type || "cardio",
        name: challenge.title,
        duration: challenge.duration,
        calories: challenge.calories,
        sets: challenge.sets,
        reps: challenge.reps,
        weight: challenge.weight,
        date: new Date(challenge.scheduledDay),
        completed: challenge.completed,
        bodyPart: challenge.bodyPart,
      })))
    } catch (error) {
      console.error('Error fetching exercises:', error)
      toast({ title: "Error", description: "Failed to fetch exercises" })
    }
  }

  const handleAddExercise = async (type: "cardio" | "strength", data: Partial<Exercise>) => {
    try {
      const response = await axios.post(`${API_BASE_URL}`, {
        title: data.name,
        description: `${type} exercise`,
        scheduledDay: format(currentDate, 'yyyy-MM-dd'),
        scheduledTime: data.duration ? `00:${data.duration}:00` : '00:00:00',
        type,
        duration: data.duration,
        calories: data.calories,
        sets: data.sets,
        reps: data.reps,
        weight: data.weight,
        bodyPart: data.bodyPart,
      })
      const newExercise = {
        id: response.data.id,
        type,
        name: response.data.title,
        duration: response.data.duration,
        calories: response.data.calories,
        sets: response.data.sets,
        reps: response.data.reps,
        weight: response.data.weight,
        date: new Date(response.data.scheduledDay),
        completed: response.data.completed,
        bodyPart: response.data.bodyPart,
      }
      setExercises([...exercises, newExercise])
      toast({ title: "Success", description: "Exercise added successfully" })
    } catch (error) {
      console.error('Error adding exercise:', error)
      toast({ title: "Error", description: "Failed to add exercise" })
    }
  }

  const handleRemoveExercise = async (id: string) => {
    try {
      await axios.delete(`${API_BASE_URL}/${id}`)
      setExercises(exercises.filter(e => e.id !== id))
      toast({ title: "Success", description: "Exercise removed successfully" })
    } catch (error) {
      console.error('Error removing exercise:', error)
      toast({ title: "Error", description: "Failed to remove exercise" })
    }
  }

  const handleToggleExerciseCompletion = async (id: string) => {
    try {
      const exercise = exercises.find(e => e.id === id)
      if (exercise) {
        const response = await axios.put(`${API_BASE_URL}/${id}`, {
          completed: !exercise.completed,
        })
        setExercises(exercises.map(e => e.id === id ? { ...e, completed: response.data.completed } : e))
        toast({ title: "Success", description: "Exercise status updated" })
      }
    } catch (error) {
      console.error('Error toggling exercise completion:', error)
      toast({ title: "Error", description: "Failed to update exercise status" })
    }
  }

  const handleChangeDate = (days: number) => {
    setCurrentDate(prevDate => addDays(prevDate, days))
  }

  return (
    
    <AuthLayout>
      <Head title="Exercise" />

      <main className="md:p-4">
        <header className="lg:mb-4 p-4">
          <div className="space-y-2">
            <h1 className="text-2xl lg:text-3xl font-semibold">
              💪 Welcome to Your Exercise Dashboard, {user.firstName}!
            </h1>
            <p className="text-base lg:text-lg text-white">Today is {format(currentDate, 'MMMM d, yyyy')}</p>
          </div>
        </header>

        <div className="flex flex-col gap-6">
          <div className="w-full mx-auto p-2 md:p-4">
            <div className="max-w-8xl mx-auto flex flex-col lg:flex-row gap-8">
              <div className="w-full max-w-7xl">
                <div className="w-full pb-4">
                  <ExerciseScheduler
                    exercises={exercises}
                    currentDate={currentDate}
                    onChangeDate={handleChangeDate}
                    onAddExercise={handleAddExercise}
                    onRemoveExercise={handleRemoveExercise}
                    onToggleExerciseCompletion={handleToggleExerciseCompletion}
                  />
                </div>
                <div className="mb-4 flex col gap-4">
                  <FitnessGoals userId={0} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </AuthLayout>
  )
}

