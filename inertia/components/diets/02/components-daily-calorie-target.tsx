"use client"

import { useState } from 'react'

import { Target } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'
import { Input } from '~/components/ui/input'
import { Button } from '~/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '~/components/ui/dialog'

import { Label } from 'recharts'
import { RadioGroup, RadioGroupItem } from '~/components/ui/radio-group'


export function DailyCalorieTarget() {
  const [calorieGoal, setCalorieGoal] = useState<number | ''>('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsDialogOpen(false)
  }

  const suggestions = [
    { label: 'Lenient Planning Target', value: 2500 },
    { label: 'Moderate Planning Target', value: 2200 },
    { label: 'Vigorous Strict Planning Target', value: 1800 },
  ]

  return (
    <Card className="w-full max-w-md bg-gradient-to-br from-cyan-400 to-blue-500 text-white">
      <CardHeader>
        <CardTitle className="text-3xl font-bold text-center text-white">
          Daily Calorie Target
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center">
        <div className="relative flex items-center justify-center">
          <svg className="w-48 h-48 transform -rotate-90">
            <circle
              cx="96"
              cy="96"
              r="66"
              fill="none"
              stroke="currentColor"
              strokeWidth="16"
              className="text-white/30"
            />
            {calorieGoal && (
              <circle
                cx="96"
                cy="96"
                r="66"
                fill="none"
                stroke="currentColor"
                strokeWidth="16"
                strokeDasharray={2 * Math.PI * 66}
                strokeDashoffset={2 * Math.PI * 66 * (1 - 1)}
                className="text-white"
              />
            )}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
         
            <div className="text-4xl font-bold">{calorieGoal || '0'}</div>
            <div className="text-xl">kcal</div>
          </div>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              variant="link"
              className="mt-4 text-white hover:text-white/80"
            >
              {calorieGoal ? 'Edit Target' : 'Set Target'}
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Set Daily Calorie Target</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                type="number"
                value={calorieGoal}
                onChange={(e) => setCalorieGoal(Number(e.target.value))}
                placeholder="Enter calorie goal"
              />
              <RadioGroup onValueChange={(value) => setCalorieGoal(Number(value))}>
                {suggestions.map((suggestion) => (
                  <div key={suggestion.value} className="flex items-center space-x-2">
                    <RadioGroupItem value={suggestion.value.toString()} id={`option-${suggestion.value}`} />
                    <Label htmlFor={`option-${suggestion.value}`}>{suggestion.label} ({suggestion.value} kcal)</Label>
                  </div>
                ))}
              </RadioGroup>
              <Button type="submit" className="w-full">Set Target</Button>
            </form>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}