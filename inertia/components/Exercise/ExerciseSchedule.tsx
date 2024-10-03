import { useState } from 'react'
import { Calendar, Plus } from 'lucide-react'
import { Button } from '../ui/button'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { Input } from '../ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'

const exerciseTypes = [
  'Cardio',
  'Strength Training',
  'Yoga',
  'Pilates',
  'Swimming',
  'Cycling',
  'Running',
  'HIIT',
  'Dance',
  'Martial Arts',
]

export default function ExerciseSchedule() {
  const [schedule, setSchedule] = useState([])
  const [newExercise, setNewExercise] = useState({ day: '', exercise: '', time: '' })

  const handleAddExercise = () => {
    if (newExercise.day && newExercise.exercise && newExercise.time) {
      setSchedule([...schedule, newExercise])
      setNewExercise({ day: '', exercise: '', time: '' })
    }
  }

  return (
    <div className=" p-2 rounded-2xl md:h-[300px] text-white shadow-2xl  bg-white overflow-y-auto">
      <div className="flex justify-between items-center mb-4 p-2 bg-[#f4f5f5ff]  rounded-xl">
        <div className="flex items-center">
          <Calendar className=" text-[#988afeff] w-8 h-8 mr-2" />
          <h2 className="text-xl font-bold text-gray-500">Weekly Schedule</h2>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r  bg-[#988afeff] hover:from-purple-600 hover:to-pink-600 transition-all duration-300">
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
              <Select
                onValueChange={(value) => setNewExercise({ ...newExercise, exercise: value })}
              >
                <SelectTrigger className="border-gray-300 text-gray-800">
                  <SelectValue placeholder="Select exercise type" />
                </SelectTrigger>
                <SelectContent>
                  {exerciseTypes.map((exercise) => (
                    <SelectItem key={exercise} value={exercise}>
                      {exercise}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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
            className="flex items-center bg-white bg-opacity-60 border-b rounded-lg p-3"
          >
            <div className="flex col gap-2 ">
              <span className="font-bold text-[16px] text-gray-700">{item.day}</span>
              <span className="text-[14px] text-gray-700">{item.time}</span>
            </div>

            <span className="text-[16px] text-orange-500 font-semibold">{item.exercise}</span>
            {item.time}
          </div>
        ))}
      </div>
    </div>
  )
}
