import * as React from "react"
import { Button } from "~/components/ui/button"
import { Input } from "~/components/ui/input"
import { Label } from "~/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select"
import exerciseData from '../exercises.json'
import { estimateCaloriesBurned } from '../utils/calorieEstimation'

type Exercise = {
  id: string
  type: "cardio" | "strength"
  name: string
  duration?: number
  calories?: number
  sets?: number
  reps?: number
  weight?: number
  bodyPart?: string
  date: Date
  completed: boolean
}

type ExerciseFormProps = {
  type: "cardio" | "strength"
  onSubmit: (type: "cardio" | "strength", data: Partial<Exercise>) => void
}

export function ExerciseForm({ type, onSubmit }: ExerciseFormProps) {
  const [selectedExercise, setSelectedExercise] = React.useState("")
  const [duration, setDuration] = React.useState(0)
  const [weight, setWeight] = React.useState(0)
  const [estimatedCalories, setEstimatedCalories] = React.useState(0)

  React.useEffect(() => {
    if (type === "cardio" && selectedExercise && duration) {
      const estimated = estimateCaloriesBurned(selectedExercise, duration)
      setEstimatedCalories(estimated)
    }
  }, [type, selectedExercise, duration])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const data: Partial<Exercise> = {
      name: formData.get("name") as string,
      ...(type === "cardio"
        ? {
            duration: Number(formData.get("duration")),
            calories: estimatedCalories,
          }
        : {
            sets: Number(formData.get("sets")),
            reps: Number(formData.get("reps")),
            weight: Number(formData.get("weight")),
            bodyPart: formData.get("bodyPart") as string,
          }),
    }
    onSubmit(type, data)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid w-full gap-2">
        <Label htmlFor="exercise">Choose Exercise</Label>
        <Select name="name" onValueChange={(value) => setSelectedExercise(value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select an exercise" />
          </SelectTrigger>
          <SelectContent>
            {exerciseData[type].map((exercise) => (
              <SelectItem key={exercise.name} value={exercise.name}>
                {exercise.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {type === "cardio" ? (
        <>
          <div className="grid w-full gap-2">
            <Label htmlFor="duration">Duration (minutes)</Label>
            <Input 
              id="duration" 
              name="duration" 
              type="number" 
              min="0" 
              required 
              onChange={(e) => setDuration(Number(e.target.value))}
            />
          </div>
          <div className="grid w-full gap-2">
            <Label htmlFor="calories">Estimated Calories Burned</Label>
            <Input id="calories" name="calories" type="number" value={estimatedCalories} readOnly />
          </div>
        </>
      ) : (
        <>
          <div className="grid w-full gap-2">
            <Label htmlFor="bodyPart">Body Part</Label>
            <Select name="bodyPart">
              <SelectTrigger>
                <SelectValue placeholder="Select body part" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="chest">Chest</SelectItem>
                <SelectItem value="back">Back</SelectItem>
                <SelectItem value="legs">Legs</SelectItem>
                <SelectItem value="shoulders">Shoulders</SelectItem>
                <SelectItem value="arms">Arms</SelectItem>
                <SelectItem value="core">Core</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex gap-4">
            <div className="grid w-full gap-2">
              <Label htmlFor="weight">Weight (lbs)</Label>
              <Input 
                id="weight" 
                name="weight" 
                type="number" 
                min="0" 
                required 
                onChange={(e) => setWeight(Number(e.target.value))}
              />
            </div>
            <div className="grid w-full gap-2">
              <Label htmlFor="sets">Sets</Label>
              <Input id="sets" name="sets" type="number" min="0" required />
            </div>
            <div className="grid w-full gap-2">
              <Label htmlFor="reps">Reps per Set</Label>
              <Input id="reps" name="reps" type="number" min="0" required />
            </div>
          </div>
        </>
      )}
      <Button type="submit" className="w-full">Add {type === "cardio" ? "Cardio" : "Strength"} Exercise</Button>
    </form>
  )
}

