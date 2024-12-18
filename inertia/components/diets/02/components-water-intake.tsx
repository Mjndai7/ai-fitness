'use client'

import { useState, useEffect } from "react"
import { Edit2, Plus } from 'lucide-react'
import { Button } from "~/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog"
import { Input } from "~/components/ui/input"
import WaterIntakeCard from "~/components/main/WaterIntakeCard"


export default function WaterIntake({
  onWaterIntakeChange,
}: {
  onWaterIntakeChange: (intake: number) => void
}) {
  const [waterIntake, setWaterIntake] = useState(0)
  const [previousWaterIntake, setPreviousWaterIntake] = useState(0)
  const [customAmount, setCustomAmount] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [lastResetDate, setLastResetDate] = useState(new Date().toDateString())

  useEffect(() => {
    const checkAndResetDaily = () => {
      const today = new Date().toDateString()
      if (today !== lastResetDate) {
        setPreviousWaterIntake(waterIntake)
        setWaterIntake(0)
        setLastResetDate(today)
      }
    }

    checkAndResetDaily()
    const intervalId = setInterval(checkAndResetDaily, 60000) // Check every minute

    return () => clearInterval(intervalId)
  }, [lastResetDate, waterIntake])

  const updateWaterIntake = (newIntake: number) => {
    setWaterIntake(newIntake)
    onWaterIntakeChange(newIntake) // Notify parent component
  }

  const addWater = (cups: number) => {
    updateWaterIntake(Math.max(0, waterIntake + cups))
  }

  const handleCustomAdd = () => {
    const amount = parseInt(customAmount)
    if (!isNaN(amount)) {
      updateWaterIntake(amount) // Reset to the custom amount
      setCustomAmount("")
      setDialogOpen(false) // Close the dialog
    }
  }

  return (
    <Card className="w-full mx-auto">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-2xl font-bold">Water Intake</CardTitle>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-500 hover:text-blue-500"
            >
              <Edit2 className="h-4 w-4" />
              <span className="sr-only">Edit water intake</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Set Custom Amount</DialogTitle>
            </DialogHeader>
            <form onSubmit={(e) => {
              e.preventDefault()
              handleCustomAdd()
            }}>
              <div className="grid gap-4 py-4">
                <div className="flex items-center gap-4">
                  <Input
                    id="custom-amount"
                    type="number"
                    placeholder="Enter cups"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    min="0"
                    className="col-span-3"
                  />
                  <Button type="submit">Set</Button>
                </div>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <WaterIntakeCard cups={waterIntake} previousCups={previousWaterIntake} />
        <div className="mt-6 space-y-2">
          <div className="flex justify-between gap-2">
            {[1, 3, 8].map((amount) => (
              <Button
                key={amount}
                variant="outline"
                className="flex-1"
                onClick={() => addWater(amount)}
              >
                +{amount} cup{amount > 1 ? 's' : ''}
              </Button>
            ))}
          </div>
          <Button
            className="w-full"
            variant="outline"
            onClick={() => setDialogOpen(true)}
          >
            <Plus className="mr-2 h-4 w-4" />
            Set Custom Amount
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

