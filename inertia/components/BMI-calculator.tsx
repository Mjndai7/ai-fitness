import { useState } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '~/components/ui/select'
import { Input } from '~/components/ui/input'
import { Button } from '~/components/ui/button'
import { Card, CardContent } from '~/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '~/components/ui/table'

export default function BMICalculator() {
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('')
  const [activityFactor, setActivityFactor] = useState('')
  const [bmiResult, setBmiResult] = useState<number | null>(null)
  const [bmiCategory, setBmiCategory] = useState('')

  const calculateBMI = () => {
    if (!height || !weight) return

    const heightInMeters = Number.parseFloat(height) / 100
    const weightInKg = Number.parseFloat(weight)

    if (heightInMeters <= 0 || weightInKg <= 0) return

    const bmi = weightInKg / (heightInMeters * heightInMeters)
    setBmiResult(Number.parseFloat(bmi.toFixed(1)))

    // Determine BMI category
    if (bmi < 18.5) {
      setBmiCategory('Underweight')
    } else if (bmi >= 18.5 && bmi < 25) {
      setBmiCategory('Healthy')
    } else if (bmi >= 25 && bmi < 30) {
      setBmiCategory('Overweight')
    } else {
      setBmiCategory('Obese')
    }
  }

  return (
    <div className="w-full  rounded-xl my-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 bg-white rounded-xl overflow-hidden">
        {/* Left section with image */}
        <div className="lg:col-span-2 relative h-70 lg:h-full rounded-b-xl md:rounded-r-xl">
          <img
            src="/images/bmi.png"
            alt="Healthy lifestyle items with a scale"
            className="object-cover w-full h-64 md:h-auto rounded-b-xl md:rounded-r-xl"
          />
        </div>

        {/* Middle section with calculator */}
        <div className="lg:col-span-6 p-6  rounded-b-3xl md:rounded-r-3xl">
          <h2 className="text-2xl font-bold mb-4">Calculate Your BMI</h2>

          <div className="space-y-4">
            <div className="flex col gap-4">
              <Input
                type="number"
                placeholder="Height (cm)"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="border-0 bg-gray-100 rounded-lg"
              />

              <Input
                type="number"
                placeholder="Weight (kg)"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="border-0 bg-gray-100 rounded-lg"
              />
            </div>
            <div className="flex col gap-4">
              <Input
                type="number"
                placeholder="Age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="border-0 bg-gray-100 rounded-lg"
              />

              <Select value={gender} onValueChange={setGender}>
                <SelectTrigger className="border-0 bg-gray-100 rounded-lg">
                  <SelectValue placeholder="Gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Select value={activityFactor} onValueChange={setActivityFactor}>
              <SelectTrigger className="border-0 bg-gray-100 rounded-lg">
                <SelectValue placeholder="Select an activity factor" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sedentary">Sedentary (little or no exercise)</SelectItem>
                <SelectItem value="light">Lightly active (light exercise 1-3 days/week)</SelectItem>
                <SelectItem value="moderate">
                  Moderately active (moderate exercise 3-5 days/week)
                </SelectItem>
                <SelectItem value="active">Active (hard exercise 6-7 days/week)</SelectItem>
                <SelectItem value="very-active">
                  Very active (very hard exercise & physical job)
                </SelectItem>
              </SelectContent>
            </Select>

            <Button
              onClick={calculateBMI}
              className="w-fit bg-brand hover:bg-green-900 text-white rounded-2xl py-2 "
              disabled={!height || !weight || !age || !gender}
            >
              Calculate BMI
            </Button>

            {bmiResult && (
              <Card className="mt-4">
                <CardContent className="pt-4">
                  <p className="text-center">
                    Your BMI: <span className="font-bold">{bmiResult}</span>
                  </p>
                  <p className="text-center">
                    Category: <span className="font-bold">{bmiCategory}</span>
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Right section with BMI chart */}
        <div className="lg:col-span-4 p-6 bg-gray-100  rounded-3xl">
          <h3 className="text-xl font-bold mb-2">BMI Calculator Chart</h3>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>BMI</TableHead>
                <TableHead>Weight status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>Below 18.5</TableCell>
                <TableCell>Underweight</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>18.5 - 24.9</TableCell>
                <TableCell>Healthy</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>25.0 - 29.9</TableCell>
                <TableCell>Overweight</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>30.0 & Above</TableCell>
                <TableCell>Obese</TableCell>
              </TableRow>
            </TableBody>
          </Table>

          <p className="text-sm mt-4 font-italic">* BMR: Metabolic Rate / BMI: Body Mass Index</p>
        </div>
      </div>
    </div>
  )
}
