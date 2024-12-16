<<<<<<< Updated upstream
/* eslint-disable unicorn/filename-case */
import { Droplets } from 'lucide-react'
import { CardTitle, CardDescription, CardHeader, Card, CardContent } from '~/components/ui/card'
=======
"use client"

import { useState, useEffect } from "react"
import { Plus, Minus } from 'lucide-react'
import { Button } from "~/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card"
import { Input } from "~/components/ui/input"
import { Label } from "~/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog"

interface WaterIntakeProps {
  currentIntake: number
  onWaterIntakeChange: (intake: number) => void
}

export default function WaterIntake({ currentIntake, onWaterIntakeChange }: WaterIntakeProps) {
  const [waterIntake, setWaterIntake] = useState(currentIntake)
  const [customAmount, setCustomAmount] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)

  useEffect(() => {
    setWaterIntake(currentIntake)
  }, [currentIntake])

  const updateWaterIntake = (newIntake: number) => {
    const updatedIntake = Math.max(0, newIntake) // Ensure water intake is not negative
    setWaterIntake(updatedIntake)
    onWaterIntakeChange(updatedIntake)
  }

  const addWater = (amount: number) => {
    updateWaterIntake(waterIntake + amount)
  }

  const handleCustomAdd = () => {
    const amount = parseInt(customAmount)
    if (!isNaN(amount)) {
      updateWaterIntake(waterIntake + amount)
      setCustomAmount("")
      setDialogOpen(false)
    }
  }
>>>>>>> Stashed changes

export function WaterIntake({ waterIntake, waterGoal }) {
  return (
<<<<<<< Updated upstream
    <Card className="w-full bg-gradient-to-br from-purple-400 to-purple-600 ">
      <CardHeader>
        <CardTitle className="text-3xl font-bold flex items-center justify-center text-center text-white">
          Water Intake
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center space-x-2 ">
          {[...Array(waterGoal)].map((_, i) => (
            <Droplets
              key={i}
              className={` ${i < waterIntake ? 'text-white' : 'text-gray-600'}`}
              style={{ width: '40px', height: '40px' }}
            />
          ))}
=======
    <Card className="w-full mx-auto">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-2xl font-bold">Water Intake</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center mb-4">
          <p className="text-4xl font-bold">{waterIntake} ml</p>
          <p className="text-sm text-gray-500">Daily Goal: 2000 ml</p>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between gap-2">
            {[100, 250, 500].map((amount) => (
              <Button
                key={amount}
                variant="outline"
                className="flex-1"
                onClick={() => addWater(amount)}
              >
                <Plus className="w-4 h-4 mr-2" />
                {amount} ml
              </Button>
            ))}
          </div>
          <div className="flex justify-between gap-2">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => updateWaterIntake(Math.max(0, waterIntake - 100))}
            >
              <Minus className="w-4 h-4 mr-2" />
              100 ml
            </Button>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="flex-1">
                  Custom Amount
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Add Custom Amount</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="custom-amount" className="text-right">
                      Amount
                    </Label>
                    <Input
                      id="custom-amount"
                      type="number"
                      placeholder="Enter ml"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      className="col-span-3"
                    />
                  </div>
                </div>
                <Button onClick={handleCustomAdd}>Add</Button>
              </DialogContent>
            </Dialog>
          </div>
>>>>>>> Stashed changes
        </div>
        <CardDescription className=" text-2xl font-bold flex items-center justify-center text-center text-white mt-2">
          {waterIntake} / {waterGoal} glasses
        </CardDescription>
      </CardContent>
    </Card>
  )
}
