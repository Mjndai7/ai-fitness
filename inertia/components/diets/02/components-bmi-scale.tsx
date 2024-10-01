import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'
import { Button } from '~/components/ui/button'
import { Input } from '~/components/ui/input'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '~/components/ui/dialog'
import { Scale } from 'lucide-react'
import { Label } from '~/components/ui/label'

export function BMIScale() {
  const [bmi, setBMI] = useState<number | null>(null)
  const [bmiCategory, setBMICategory] = useState<string>('')
  const [height, setHeight] = useState<string>('')
  const [weight, setWeight] = useState<string>('')

  const calculateBMI = () => {
    const heightInMeters = Number.parseFloat(height) / 100
    const weightInKg = Number.parseFloat(weight)

    if (heightInMeters > 0 && weightInKg > 0) {
      const bmiValue = weightInKg / (heightInMeters * heightInMeters)
      setBMI(bmiValue)

      if (bmiValue < 18.5) {
        setBMICategory('Underweight')
      } else if (bmiValue < 25) {
        setBMICategory('Normal weight')
      } else if (bmiValue < 30) {
        setBMICategory('Overweight')
      } else {
        setBMICategory('Obese')
      }
    }
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>BMI Scale</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center">
        {bmi !== null ? (
          <>
            <div className="text-4xl font-bold mb-2">{bmi.toFixed(1)}</div>
            <div className="text-sm text-muted-foreground mb-4">{bmiCategory}</div>
          </>
        ) : (
          <div className="text-sm text-muted-foreground mb-4">Calculate your BMI</div>
        )}
        <Scale className="w-8 h-8 mb-4 text-primary" />
        <Dialog>
          <DialogTrigger asChild>
            <Button className="w-full">Calculate BMI</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Calculate Your BMI</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="height" className="text-right">
                  Height (cm)
                </Label>
                <Input
                  id="height"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="col-span-3"
                  type="number"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="weight" className="text-right">
                  Weight (kg)
                </Label>
                <Input
                  id="weight"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="col-span-3"
                  type="number"
                />
              </div>
            </div>
            <Button onClick={calculateBMI}>Calculate</Button>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}
