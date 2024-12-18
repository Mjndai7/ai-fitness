'use client'

import { Calendar, Plus } from "lucide-react"
import { useState, useEffect } from "react"
import { Button } from "~/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "~/components/ui/dialog"
import { Input } from "~/components/ui/input"
import { Label } from "~/components/ui/label"

const initialExerciseTypes = [
  { name: 'Cardio', bodyPart: 'full body' },
  { name: 'Strength Training', bodyPart: 'full body' },
  { name: 'Yoga', bodyPart: 'full body' },
  { name: 'Pilates', bodyPart: 'full body' },
  { name: 'Swimming', bodyPart: 'full body' },
  { name: 'Cycling', bodyPart: 'legs' },
  { name: 'Running', bodyPart: 'legs' },
  { name: 'HIIT', bodyPart: 'full body' },
  { name: 'Dance', bodyPart: 'full body' },
  { name: 'Martial Arts', bodyPart: 'full body' },
  // Arms
  { name: 'Bicep Curls', bodyPart: 'arms' },
  { name: 'Tricep Dips', bodyPart: 'arms' },
  { name: 'Push-Ups', bodyPart: 'arms' },
  { name: 'Hammer Curls', bodyPart: 'arms' },
  // Legs
  { name: 'Squats', bodyPart: 'legs' },
  { name: 'Lunges', bodyPart: 'legs' },
  { name: 'Leg Press', bodyPart: 'legs' },
  { name: 'Calf Raises', bodyPart: 'legs' },
  // Back
  { name: 'Pull-Ups', bodyPart: 'back' },
  { name: 'Rows', bodyPart: 'back' },
  { name: 'Deadlifts', bodyPart: 'back' },
  { name: 'Lat Pull-Downs', bodyPart: 'back' },
  // Belly (Core)
  { name: 'Crunches', bodyPart: 'belly' },
  { name: 'Planks', bodyPart: 'belly' },
  { name: 'Russian Twists', bodyPart: 'belly' },
  { name: 'Leg Raises', bodyPart: 'belly' },
]

interface Exercise {
  id?: string;
  name: string;
  bodyPart?: string;
}

interface ScheduleItem {
  day: string;
  exercise: string;
  time: string;
  reps: string;
  sets: string;
}

export default function ExerciseSchedule() {
  const [schedule, setSchedule] = useState<ScheduleItem[]>([])
  const [newExercise, setNewExercise] = useState<ScheduleItem>({ day: '', exercise: '', time: '', reps: '', sets: '' })
  const [allExercises, setAllExercises] = useState<Exercise[]>([])
  const [filteredExercises, setFilteredExercises] = useState<Exercise[]>([])
  const [bodyPart, setBodyPart] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchExercises = async () => {
      const url = 'https://exercisedb.p.rapidapi.com/exercises';
      const options = {
        method: 'GET',
        headers: {
          'X-RapidAPI-Key': '5cb83613d9msh3aa3e9ffaee086fp146238jsn7757fd4d6279', 
          'X-RapidAPI-Host': 'exercisedb.p.rapidapi.com'
        }
      };

      try {
        const response = await fetch(url, options); 
        const result = await response.json();
        const formattedExercises: Exercise[] = [
          ...initialExerciseTypes,
          ...result.map((exercise: any) => ({
            id: exercise.id,
            name: exercise.name,
            bodyPart: exercise.bodyPart
          }))
        ];
        setAllExercises(formattedExercises);
        setFilteredExercises(formattedExercises);
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching exercises:', error);
        setError('Failed to fetch exercises. Using default list.');
        setFilteredExercises(initialExerciseTypes);
        setIsLoading(false);
      }
    };

    fetchExercises();
  }, []);

  useEffect(() => {
    if (bodyPart) {
      const filtered = allExercises.filter(exercise => 
        exercise.bodyPart?.toLowerCase().includes(bodyPart.toLowerCase()) ||
        exercise.name.toLowerCase().includes(bodyPart.toLowerCase())
      );
      setFilteredExercises(filtered);
    } else {
      setFilteredExercises(allExercises);
    }
  }, [bodyPart, allExercises]);

  const handleAddExercise = () => {
    if (newExercise.day && newExercise.exercise && newExercise.time && newExercise.reps && newExercise.sets) {
      setSchedule([...schedule, newExercise])
      setNewExercise({ day: '', exercise: '', time: '', reps: '', sets: '' })
    }
  }

  return (
    <div className="p-2 rounded-2xl md:h-[300px] text-white shadow-2xl bg-white overflow-y-auto">
      <div className="flex justify-between items-center mb-4 p-2 bg-[#f4f5f5ff] rounded-xl">
        <div className="flex items-center">
          <Calendar className="text-[#988afeff] w-8 h-8 mr-2" />
          <h2 className="text-xl font-bold text-gray-500">Weekly Schedule</h2>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r bg-[#988afeff] hover:from-purple-600 hover:to-pink-600 transition-all duration-300">
              <Plus className="w-4 h-4 mr-2" /> Add Exercise
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] bg-white text-gray-800">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-center text-gray-800">
                Add New Exercise
              </DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <Select onValueChange={(value) => setNewExercise({ ...newExercise, day: value })}>
                <SelectTrigger className="border-gray-300 text-gray-800">
                  <SelectValue placeholder="Select day" />
                </SelectTrigger>
                <SelectContent>
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                    <SelectItem key={day} value={day}>
                      {day}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="space-y-2">
                <Label htmlFor="bodyPart" className="text-sm font-medium text-gray-700">
                  Body Part to Train
                </Label>
                <Input
                  id="bodyPart"
                  placeholder="Enter body part (e.g., arms, legs, back, belly)"
                  value={bodyPart}
                  onChange={(e) => setBodyPart(e.target.value)}
                  className="border-gray-300 text-gray-800"
                />
              </div>
              <Select
                onValueChange={(value) => setNewExercise({ ...newExercise, exercise: value })}
              >
                <SelectTrigger className="border-gray-300 text-gray-800">
                  <SelectValue placeholder="Select exercise type" />
                </SelectTrigger>
                <SelectContent>
                  {isLoading ? (
                    <SelectItem value="loading">Loading exercises...</SelectItem>
                  ) : error ? (
                    <SelectItem value="error">{error}</SelectItem>
                  ) : filteredExercises.length === 0 ? (
                    <SelectItem value="no-results">No exercises found for this body part</SelectItem>
                  ) : (
                    filteredExercises.map((exercise) => (
                      <SelectItem key={exercise.id || exercise.name} value={exercise.name}>
                        {exercise.name}
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
              <div className="flex col gap-4">         
           
              <div className="">
              <Label htmlFor="sets" className="text-sm font-medium text-gray-700">
                  Sets
                </Label>
                <Input
                  id="sets"
                  placeholder="Enter number of sets (e.g., 3)"
                  value={newExercise.sets}
                  onChange={(e) => setNewExercise({ ...newExercise, sets: e.target.value })}
                  className="border-gray-300 text-gray-800"
                />
              </div>
                
                <div className="">
                <Label htmlFor="reps" className="text-sm font-medium text-gray-700">
                 Reps/Duration
                </Label>
                <Input
                  id="reps"
                  placeholder="Enter reps or duration (e.g., 10 reps, 30 sec)"
                  value={newExercise.reps}
                  onChange={(e) => setNewExercise({ ...newExercise, reps: e.target.value })}
                  className="border-gray-300 text-gray-800"
                />
                </div>
                 
              
              </div>
              <Label htmlFor="Time" className="text-sm font-medium text-gray-700">
                 Time
              </Label>
              <Input
                type="time"
                value={newExercise.time}
                onChange={(e) => setNewExercise({ ...newExercise, time: e.target.value })}
                className="border-gray-300 text-gray-800"
              />
             
              <Button
                onClick={handleAddExercise}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 transition-all duration-300"
              >
                Add Exercise
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <div className="space-y-3">
        {schedule.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between bg-white bg-opacity-60 border-b rounded-lg p-3"
          >
            <div className="flex flex-col">
              <span className="font-bold text-[16px] text-gray-700">{item.day}</span>
              <span className="text-[14px] text-gray-700">{item.time}</span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[16px] text-orange-500 font-semibold">{item.exercise}</span>
              <span className="text-[14px] text-gray-600">{item.sets} sets of {item.reps}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}