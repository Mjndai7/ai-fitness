"use client"

import { useState } from "react"
import { Calculator, Info } from "lucide-react"
import { Button } from "~/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select"
import { Input } from "~/components/ui/input"
import { Label } from "~/components/ui/label"
import { RadioGroup, RadioGroupItem } from "~/components/ui/radio-group"
import { Popover, PopoverContent, PopoverTrigger } from "~/components/ui/popover"


export default function BMIScale() {
  const [height, setHeight] = useState("")
  const [weight, setWeight] = useState("")
  const [heightUnit, setHeightUnit] = useState("cm")
  const [weightUnit, setWeightUnit] = useState("kg")
  const [bmi, setBmi] = useState<number | null>(null)
  const [sex, setSex] = useState("male")
  const [dialogOpen, setDialogOpen] = useState(false)

  const calculateBMI = () => {
    let heightInMeters: number
    let weightInKg: number

    if (heightUnit === "cm") {
      heightInMeters = parseFloat(height) / 100
    } else {
      const [feet, inches] = height.split("'")
      const totalInches = (parseInt(feet) * 12) + (inches ? parseInt(inches) : 0)
      heightInMeters = totalInches * 0.0254
    }

    weightInKg = weightUnit === "kg" ? parseFloat(weight) : parseFloat(weight) * 0.453592

    const bmiValue = weightInKg / (heightInMeters * heightInMeters)
    setBmi(parseFloat(bmiValue.toFixed(1)))
    setDialogOpen(false)
  }

  const getBMICategory = (bmiValue: number) => {
    if (bmiValue < 18.5) return { category: "Underweight", color: "text-blue-500" }
    if (bmiValue < 25) return { category: "Normal weight", color: "text-green-500" }
    if (bmiValue < 30) return { category: "Overweight", color: "text-orange-500" }
    return { category: "Obese", color: "text-red-500" }
  }

  return (
    <Card className="w-full max-w-lg">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-2xl font-bold">BMI Calculator</CardTitle>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" size="icon">
              <Calculator className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Calculate Your BMI</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label>Sex</Label>
                <RadioGroup
                  defaultValue={sex}
                  onValueChange={setSex}
                  className="flex space-x-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="male" id="male" />
                    <Label htmlFor="male">Male</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="female" id="female" />
                    <Label htmlFor="female">Female</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="height">Height</Label>
                  <div className="flex space-x-2">
                    <Input
                      id="height"
                      placeholder={heightUnit === "cm" ? "175" : "5'11"}
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                    />
                    <Select
                      value={heightUnit}
                      onValueChange={setHeightUnit}
                    >
                      <SelectTrigger className="w-[80px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cm">cm</SelectItem>
                        <SelectItem value="ft">ft</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="weight">Weight</Label>
                  <div className="flex space-x-2">
                    <Input
                      id="weight"
                      placeholder="70"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                    />
                    <Select
                      value={weightUnit}
                      onValueChange={setWeightUnit}
                    >
                      <SelectTrigger className="w-[80px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="kg">kg</SelectItem>
                        <SelectItem value="lbs">lbs</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <Button onClick={calculateBMI}>Calculate BMI</Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {bmi !== null && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">{bmi}</p>
                <p className={`text-sm font-medium ${getBMICategory(bmi).color}`}>
                  {getBMICategory(bmi).category}
                </p>
              </div>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="icon">
                    <Info className="h-4 w-4" />
                    <span className="sr-only">BMI Categories</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-80">
                  <div className="grid gap-4">
                    <div className="space-y-2">
                      <h4 className="font-medium leading-none">BMI Categories</h4>
                      <p className="text-sm text-muted-foreground">
                        Understanding your BMI result
                      </p>
                    </div>
                    <div className="grid gap-2">
                      <div className="grid grid-cols-2 items-center gap-4">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-blue-500" />
                          <span className="text-sm">Underweight</span>
                        </div>
                        <span className="text-sm">&lt; 18.5</span>
                      </div>
                      <div className="grid grid-cols-2 items-center gap-4">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-green-500" />
                          <span className="text-sm">Normal weight</span>
                        </div>
                        <span className="text-sm">18.5 - 24.9</span>
                      </div>
                      <div className="grid grid-cols-2 items-center gap-4">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-orange-500" />
                          <span className="text-sm">Overweight</span>
                        </div>
                        <span className="text-sm">25 - 29.9</span>
                      </div>
                      <div className="grid grid-cols-2 items-center gap-4">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-red-500" />
                          <span className="text-sm">Obese</span>
                        </div>
                        <span className="text-sm">≥ 30</span>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </div>

            <div className="relative h-3 w-full rounded-full bg-gray-100">
              <div
                className="absolute h-full rounded-full transition-all"
                style={{
                  width: `${Math.min(100, (bmi / 40) * 100)}%`,
                  backgroundColor: getBMICategory(bmi).color.replace('text-', 'bg-')
                }}
              />
              <div className="absolute -top-2 h-7 w-1 bg-gray-900" style={{ left: '18.5%' }} />
              <div className="absolute -top-2 h-7 w-1 bg-gray-900" style={{ left: '25%' }} />
              <div className="absolute -top-2 h-7 w-1 bg-gray-900" style={{ left: '30%' }} />
            </div>
          </div>
        )}

        {bmi === null && (
          <div className="flex h-[150px] items-center justify-center text-gray-500">
            <p>Click the calculator icon to determine your BMI</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}