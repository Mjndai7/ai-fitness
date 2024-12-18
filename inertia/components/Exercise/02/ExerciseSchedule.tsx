import * as React from "react"
import { Plus, Dumbbell, Heart, Trash2, CheckCircle, BarChart2, ChevronLeft, ChevronRight, Search, Check } from 'lucide-react'
import { format, startOfWeek, endOfWeek, addDays } from 'date-fns'

import { Button } from "~/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "~/components/ui/dialog"
import { Input } from "~/components/ui/input"
import { Label } from "~/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card"
import { Popover, PopoverContent, PopoverTrigger } from "~/components/ui/popover"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from "~/components/ui/command"

import exerciseData from './exercises.json'
import { cn } from "~/lib/utils"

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

interface ExerciseSchedulerProps {
  exercises: Exercise[]
  currentDate: Date
  onChangeDate: (days: number) => void
  onAddExercise: (type: "cardio" | "strength", data: Partial<Exercise>) => void
  onRemoveExercise: (id: string) => void
  onToggleExerciseCompletion: (id: string) => void
}

export default function ExerciseScheduler({
  exercises,
  currentDate,
  onChangeDate,
  onAddExercise,
  onRemoveExercise,
  onToggleExerciseCompletion
}: ExerciseSchedulerProps) {
  const [open, setOpen] = React.useState(false)

  const changeDate = (days: number) => {
    onChangeDate(days)
  }

  const getTotals = (type: "cardio" | "strength") => {
    return exercises
      .filter((e) => e.type === type && e.date.toDateString() === currentDate.toDateString())
      .reduce(
        (acc, curr) => ({
          duration: (acc.duration || 0) + (curr.duration || 0),
          calories: (acc.calories || 0) + (curr.calories || 0),
          sets: (acc.sets || 0) + (curr.sets || 0),
        }),
        { duration: 0, calories: 0, sets: 0 }
      )
  }

  const getWeeklySummary = () => {
    const startOfCurrentWeek = startOfWeek(currentDate)
    const endOfCurrentWeek = endOfWeek(currentDate)
    const thisWeekExercises = exercises.filter(e => e.date >= startOfCurrentWeek && e.date <= endOfCurrentWeek)
    const completedExercises = thisWeekExercises.filter(e => e.completed)

    return {
      totalExercises: thisWeekExercises.length,
      completedExercises: completedExercises.length,
      completionRate: thisWeekExercises.length > 0 
        ? (completedExercises.length / thisWeekExercises.length * 100).toFixed(2)
        : 0
    }
  }

  const weeklySummary = getWeeklySummary()

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 bg-gradient-to-br from-orange-100 to-blue-100 rounded-lg shadow-lg">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 space-y-4 sm:space-y-0">
        <h1 className="text-2xl sm:text-3xl font-bold text-orange-600">Exercise Schedule</h1>
        <div className="flex items-center space-x-2 sm:space-x-4">
          <Button onClick={() => changeDate(-1)} variant="outline" size="icon" className="sm:hidden">
            <ChevronLeft className="h-4 w-4" />
            <span className="sr-only">Previous Day</span>
          </Button>
          <Button onClick={() => changeDate(-1)} variant="outline" className="hidden sm:flex">
            Previous Day
          </Button>
          <div className="text-base sm:text-lg font-semibold">{format(currentDate, 'MMMM d, yyyy')}</div>
          <Button onClick={() => changeDate(1)} variant="outline" className="hidden sm:flex">
            Next Day
          </Button>
          <Button onClick={() => changeDate(1)} variant="outline" size="icon" className="sm:hidden">
            <ChevronRight className="h-4 w-4" />
            <span className="sr-only">Next Day</span>
          </Button>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white">
              <Plus className="mr-2 h-4 w-4" />
              Add Exercise
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Add New Exercise</DialogTitle>
            </DialogHeader>
            <AddExerciseForm addExercise={onAddExercise} />
          </DialogContent>
        </Dialog>
      </div>

      <WeeklySummaryCard summary={weeklySummary} />

      <div className="grid gap-8 md:grid-cols-1">
        <ExerciseTable
          title="Cardiovascular"
          icon={<Heart className="mr-2 h-5 w-5" />}
          exercises={exercises.filter(e => e.type === "cardio" && e.date.toDateString() === currentDate.toDateString())}
          removeExercise={onRemoveExercise}
          toggleExerciseCompletion={onToggleExerciseCompletion}
          totals={getTotals("cardio")}
          type="cardio"
        />
        <ExerciseTable
          title="Strength Training"
          icon={<Dumbbell className="mr-2 h-5 w-5" />}
          exercises={exercises.filter(e => e.type === "strength" && e.date.toDateString() === currentDate.toDateString())}
          removeExercise={onRemoveExercise}
          toggleExerciseCompletion={onToggleExerciseCompletion}
          totals={getTotals("strength")}
          type="strength"
        />
      </div>
    </div>
  )
}

function AddExerciseForm({ addExercise }: { addExercise: (type: "cardio" | "strength", data: Partial<Exercise>) => void }) {
  const [exerciseType, setExerciseType] = React.useState<"cardio" | "strength">("cardio")

  return (
    <Tabs defaultValue="cardio" className="w-full" onValueChange={(value) => setExerciseType(value as "cardio" | "strength")}>
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="cardio">Cardiovascular</TabsTrigger>
        <TabsTrigger value="strength">Strength Training</TabsTrigger>
      </TabsList>
      <TabsContent value="cardio">
        <ExerciseForm type="cardio" onSubmit={addExercise} />
      </TabsContent>
      <TabsContent value="strength">
        <ExerciseForm type="strength" onSubmit={addExercise} />
      </TabsContent>
    </Tabs>
  )
}

function WeeklySummaryCard({ summary }: { summary: { totalExercises: number, completedExercises: number, completionRate: string } }) {
  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle className="flex items-center text-orange-600">
          <BarChart2 className="mr-2 h-5 w-5" />
          Weekly Summary
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-orange-500">{summary.totalExercises}</p>
            <p className="text-sm text-gray-600">Total Exercises</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-green-500">{summary.completedExercises}</p>
            <p className="text-sm text-gray-600">Completed</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-blue-500">{summary.completionRate}%</p>
            <p className="text-sm text-gray-600">Completion Rate</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function ExerciseTable({ title, icon, exercises, removeExercise, toggleExerciseCompletion, totals, type }: {
  title: string
  icon: React.ReactNode
  exercises: Exercise[]
  removeExercise: (id: string) => void
  toggleExerciseCompletion: (id: string) => void
  totals: { duration?: number, calories?: number, sets?: number }
  type: "cardio" | "strength"
}) {
  return (
    <Card className="bg-white">
      <CardHeader className="bg-gray-100">
        <CardTitle className="flex items-center text-gray-700">
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-gray-700">
                <th className="pb-2 font-medium">Exercise</th>
                {type === "cardio" ? (
                  <>
                    <th className="pb-2 font-medium">Minutes</th>
                    <th className="pb-2 font-medium">Calories</th>
                  </>
                ) : (
                  <>
                    <th className="pb-2 font-medium">Body Part</th>
                    <th className="pb-2 font-medium">Sets x Reps</th>
                    <th className="pb-2 font-medium">Weight</th>
                  </>
                )}
                <th className="pb-2 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {exercises.map((exercise) => (
                <tr key={exercise.id} className={`hover:bg-gray-50 transition-colors ${exercise.completed ? 'text-gray-400' : ''}`}>
                  <td className="py-2">{exercise.name}</td>
                  {type === "cardio" ? (
                    <>
                      <td className="py-2">{exercise.duration}</td>
                      <td className="py-2">{exercise.calories}</td>
                    </>
                  ) : (
                    <>
                      <td className="py-2 capitalize">{exercise.bodyPart}</td>
                      <td className="py-2">{exercise.sets} x {exercise.reps}</td>
                      <td className="py-2">{exercise.weight} lbs</td>
                    </>
                  )}
                  <td className="py-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toggleExerciseCompletion(exercise.id)}
                      className={exercise.completed ? 'text-green-500' : 'text-gray-400'}
                    >
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeExercise(exercise.id)}
                      className="text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-gray-200">
                <td className="pt-2 font-medium text-gray-700">Total</td>
                {type === "cardio" ? (
                  <>
                    <td className="pt-2 text-gray-700">{totals.duration}</td>
                    <td className="pt-2 text-gray-700">{totals.calories}</td>
                  </>
                ) : (
                  <>
                    <td className="pt-2"></td>
                    <td className="pt-2 text-gray-700">{totals.sets} sets</td>
                    <td className="pt-2"></td>
                  </>
                )}
                <td className="pt-2"></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}

function ExerciseForm({ type, onSubmit }: { type: "cardio" | "strength", onSubmit: (type: "cardio" | "strength", data: Partial<Exercise>) => void }) {
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState("")
  const [selectedBodyPart, setSelectedBodyPart] = React.useState("")
  const [filteredExercises, setFilteredExercises] = React.useState(exerciseData[type])

  React.useEffect(() => {
    if (type === "strength" && selectedBodyPart) {
      setFilteredExercises(exerciseData.strength.filter(exercise => exercise.bodyPart.toLowerCase().includes(selectedBodyPart.toLowerCase())))
    } else {
      setFilteredExercises(exerciseData[type])
    }
  }, [type, selectedBodyPart])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const data: Partial<Exercise> = {
      name: value,
      ...(type === "cardio"
        ? {
            duration: Number(formData.get("duration")),
            calories: Number(formData.get("duration")) * (exerciseData.cardio.find(e => e.name === value)?.caloriesPerMinute || 0),
          }
        : {
            sets: Number(formData.get("sets")),
            reps: Number(formData.get("reps")),
            weight: Number(formData.get("weight")),
            bodyPart: selectedBodyPart,
          }),
    }
    onSubmit(type, data)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 w-full">
      {type === "strength" && (
        <div className="grid w-full gap-2">
          <Label htmlFor="bodyPart">Body Part</Label>
          <Select name="bodyPart" onValueChange={setSelectedBodyPart}>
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
      )}
      <div className="grid w-full gap-2">
        <Label htmlFor="exercise">Choose Exercise</Label>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className="w-full justify-between"
            >
              {value
                ? filteredExercises.find((exercise) => exercise.name === value)?.name
                : "Select exercise..."}
              <Search className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[300px] p-0">
            <Command>
              <CommandInput placeholder="Search exercise..." className="h-9" />
              <CommandEmpty>No exercise found.</CommandEmpty>
              <CommandGroup>
                {filteredExercises.map((exercise) => (
                  <CommandItem
                    key={exercise.name}
                    onSelect={() => {
                      setValue(exercise.name)
                      setOpen(false)
                    }}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        value === exercise.name ? "opacity-100" : "opacity-0"
                      )}
                    />
                    {exercise.name}
                  </CommandItem>
                ))}
              </CommandGroup>
            </Command>
          </PopoverContent>
        </Popover>
      </div>
      {type === "cardio" ? (
        <>
          <div className="grid w-full gap-2">
            <Label htmlFor="duration">Duration (minutes)</Label>
            <Input id="duration" name="duration" type="number" min="0" required />
          </div>
        </>
      ) : (
        <>
          <div className="flex gap-4">
            <div className="grid w-full gap-2">
              <Label htmlFor="weight">Weight (lbs)</Label>
              <Input id="weight" name="weight" type="number" min="0" required />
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
      <Button type="submit" className="w-full bg-gray-700 hover:bg-gray-600 text-white">Add {type === "cardio" ? "Cardio" : "Strength"} Exercise</Button>
    </form>
  )
}

