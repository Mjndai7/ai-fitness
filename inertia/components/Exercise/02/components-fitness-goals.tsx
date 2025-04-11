import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '~/components/ui/dialog'
import { Button } from '~/components/ui/button'
import { Input } from '~/components/ui/input'
import { Label } from '~/components/ui/label'
import { PlusCircle, Edit, Trash2 } from 'lucide-react'
import { Textarea } from '~/components/ui/textarea'
import { Progress } from '~/components/ui/progress'

import { fetchUserGoals, createGoal, updateGoal, deleteGoal } from '~/lib/WeightApiHandler'
import { toast } from 'sonner'

interface Goal {
  id: number
  name: string
  target: number
  unit: string
  duration: number
  endDate: Date
  logs: { id: number; value: number; notes: string; createdAt: Date }[]
}

interface FitnessGoalsProps {
  userId: number
}

export function FitnessGoals({ userId }: FitnessGoalsProps) {
  const [goals, setGoals] = useState<Goal[]>([])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isLogDialogOpen, setIsLogDialogOpen] = useState(false)
  const [newGoal, setNewGoal] = useState({ name: '', target: '', unit: '', duration: '' })
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null)
  const [newLog, setNewLog] = useState({ value: '', notes: '' })

  useEffect(() => {
    fetchGoals()
  }, [userId])

  const fetchGoals = async () => {
    try {
      const response = await fetchUserGoals<Goal[]>(userId)
      setGoals(response.data)
    } catch (error) {
      console.error('Error fetching goals:', error)
      toast({ title: 'Error', description: 'Failed to fetch goals' })
    }
  }

  const handleAddGoal = async (e: React.FormEvent) => {
    e.preventDefault()
    if (newGoal.name && newGoal.target && newGoal.unit && newGoal.duration) {
      try {
        const goalData = {
          name: newGoal.name,
          target: parseFloat(newGoal.target),
          unit: newGoal.unit,
          duration: parseInt(newGoal.duration),
          endDate: new Date(Date.now() + parseInt(newGoal.duration) * 24 * 60 * 60 * 1000),
        }
        const response = await createGoal(goalData)
        setGoals([...goals, response.data])
        setNewGoal({ name: '', target: '', unit: '', duration: '' })
        setIsDialogOpen(false)
        toast({ title: 'Success', description: 'Goal added successfully!' })
      } catch (error) {
        console.error('Error adding goal:', error)
        toast({ title: 'Error', description: 'Failed to add goal' })
      }
    }
  }

  const handleDeleteGoal = async (goalId: number) => {
    try {
      await deleteGoal(goalId)
      setGoals(goals.filter((goal) => goal.id !== goalId))
      toast({ title: 'Success', description: 'Goal deleted!' })
    } catch (error) {
      console.error('Error deleting goal:', error)
      toast({ title: 'Error', description: 'Failed to delete goal' })
    }
  }

  const handleAddLog = async (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedGoal && newLog.value) {
      try {
        const logData = {
          value: parseFloat(newLog.value),
          notes: newLog.notes,
        }
        const response = await updateGoal(selectedGoal.id, {
          logs: [...selectedGoal.logs, logData],
        })
        setGoals(goals.map((goal) => (goal.id === selectedGoal.id ? response.data : goal)))
        setNewLog({ value: '', notes: '' })
        setIsLogDialogOpen(false)
        toast({ title: 'Success', description: 'Progress logged!' })
      } catch (error) {
        console.error('Error logging progress:', error)
        toast({ title: 'Error', description: 'Failed to log progress' })
      }
    }
  }

  const calculateProgress = (goal: Goal): number => {
    if (!goal.logs.length) return 0
    const totalLogged = goal.logs.reduce((sum, log) => sum + log.value, 0)
    return (totalLogged / goal.target) * 100
  }

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-xl bg-white p-3 rounded-xl font-bold text-gray-500">
          Fitness Goals
        </CardTitle>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" size="icon">
              <PlusCircle className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Goal</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddGoal} className="space-y-4">
              <div>
                <Label htmlFor="goalName">Goal Name</Label>
                <Input
                  id="goalName"
                  value={newGoal.name}
                  onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="goalTarget">Target</Label>
                <Input
                  id="goalTarget"
                  type="number"
                  value={newGoal.target}
                  onChange={(e) => setNewGoal({ ...newGoal, target: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="goalUnit">Unit</Label>
                <Input
                  id="goalUnit"
                  value={newGoal.unit}
                  onChange={(e) => setNewGoal({ ...newGoal, unit: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="goalDuration">Duration (days)</Label>
                <Input
                  id="goalDuration"
                  type="number"
                  value={newGoal.duration}
                  onChange={(e) => setNewGoal({ ...newGoal, duration: e.target.value })}
                />
              </div>
              <Button type="submit">Add Goal</Button>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent className="flex flex-wrap justify-around gap-4">
        {goals.length === 0 ? (
          <div className="flex items-center justify-center w-full h-32 text-gray-500">
            No goals yet. Click + to add a goal.
          </div>
        ) : (
          goals.map((goal) => (
            <Card key={goal.id} className="w-64">
              <CardHeader>
                <CardTitle className="text-lg">{goal.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <Progress value={calculateProgress(goal)} className="w-full" />
                  <p className="text-sm text-gray-500 mt-1">
                    {goal.logs.length > 0 ? `${goal.logs[goal.logs.length - 1].value}` : '0'} /{' '}
                    {goal.target} {goal.unit}
                  </p>
                </div>
                <p className="text-xs text-gray-500 mb-2">
                  {Math.ceil(
                    (new Date(goal.endDate).getTime() - new Date().getTime()) / (1000 * 3600 * 24)
                  )}{' '}
                  days left
                </p>
                <div className="flex justify-between">
                  <Dialog open={isLogDialogOpen} onOpenChange={setIsLogDialogOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm" onClick={() => setSelectedGoal(goal)}>
                        <Edit className="h-4 w-4 mr-2" />
                        Log Progress
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Log Progress for {selectedGoal?.name}</DialogTitle>
                      </DialogHeader>
                      <form onSubmit={handleAddLog} className="space-y-4">
                        <div>
                          <Label htmlFor="logValue">Value ({selectedGoal?.unit})</Label>
                          <Input
                            id="logValue"
                            type="number"
                            value={newLog.value}
                            onChange={(e) => setNewLog({ ...newLog, value: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="logNotes">Notes</Label>
                          <Textarea
                            id="logNotes"
                            value={newLog.notes}
                            onChange={(e) => setNewLog({ ...newLog, notes: e.target.value })}
                          />
                        </div>
                        <Button variant="outline" type="submit">
                          Log Progress
                        </Button>
                      </form>
                    </DialogContent>
                  </Dialog>
                  <Button size="sm" variant="outline" onClick={() => handleDeleteGoal(goal.id)}>
                    <Trash2 className="h-5 w-5 text-red-400 bg-white" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </CardContent>
    </Card>
  )
}
