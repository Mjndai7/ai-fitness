'use client'

import { useState, useEffect } from 'react'
import { format, parseISO, isToday, isYesterday, subDays } from 'date-fns'
import { Droplet, Plus, Minus, CupSodaIcon as Cup, History, RefreshCw } from 'lucide-react'

import { Button } from '~/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '~/components/ui/card'
import { Input } from '~/components/ui/input'
import { Progress } from '~/components/ui/progress'
import { Separator } from '~/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '~/components/ui/tabs'
import { Badge } from '~/components/ui/badge'

interface WaterIntake {
  id: string
  amount: number // in ml
  timestamp: string
}

interface DailyTotal {
  date: string
  total: number // in ml
}

interface WaterIntakeTrackerProps {
  dietId?: number
  initialWaterIntake?: number
  onUpdate?: (newTotal: number) => void
}

// Constants
const DAILY_GOAL = 2000 // 2 liters (2000ml) daily goal
const DROPLET_VALUE = DAILY_GOAL / 4 // Each droplet represents 25% of daily goal
const CUP_VALUE = DROPLET_VALUE / 2 // Each cup is half a droplet (12.5% of goal)

// Helper functions
const getProgressPercentage = (total: number): number => {
  return Math.min(100, Math.round((total / DAILY_GOAL) * 100))
}

const getEncouragingMessage = (percentage: number): { message: string; color: string } => {
  if (percentage === 0) {
    return { message: 'Start your hydration journey today!', color: 'text-blue-500' }
  } else if (percentage < 25) {
    return {
      message: 'Great start! Keep drinking water throughout the day.',
      color: 'text-blue-500',
    }
  } else if (percentage < 50) {
    return { message: "You're making progress! Stay consistent.", color: 'text-blue-600' }
  } else if (percentage < 75) {
    return { message: 'Halfway there! Your body thanks you.', color: 'text-blue-700' }
  } else if (percentage < 100) {
    return { message: 'Almost there! Just a bit more to reach your goal.', color: 'text-blue-800' }
  } else {
    return { message: 'Goal achieved! Excellent hydration today!', color: 'text-green-600' }
  }
}

const formatDate = (dateString: string): string => {
  const date = parseISO(dateString)
  if (isToday(date)) {
    return 'Today'
  } else if (isYesterday(date)) {
    return 'Yesterday'
  } else {
    return format(date, 'EEEE, MMMM d')
  }
}

export default function WaterIntakeTracker({
  dietId,
  initialWaterIntake = 0,
  onUpdate,
}: WaterIntakeTrackerProps) {
  // State
  const [intakes, setIntakes] = useState<WaterIntake[]>([])
  const [dailyTotals, setDailyTotals] = useState<DailyTotal[]>([])
  const [newAmount, setNewAmount] = useState<number>(250) // Default to 250ml (a cup)
  const [todayTotal, setTodayTotal] = useState<number>(initialWaterIntake)
  const [activeTab, setActiveTab] = useState<string>('today')
  const [isLoading, setIsLoading] = useState(false)

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedIntakes = localStorage.getItem('waterIntakes')
    if (savedIntakes) {
      const parsedIntakes = JSON.parse(savedIntakes) as WaterIntake[]
      setIntakes(parsedIntakes)
    }

    // If we have an initial water intake from the diet, set it as today's total
    if (initialWaterIntake > 0) {
      setTodayTotal(initialWaterIntake)
    }
  }, [initialWaterIntake])

  // Calculate daily totals and today's total whenever intakes change
  useEffect(() => {
    // Save to localStorage
    localStorage.setItem('waterIntakes', JSON.stringify(intakes))

    // Calculate daily totals
    const totals = new Map<string, number>()

    intakes.forEach((intake) => {
      const date = intake.timestamp.split('T')[0]
      const currentTotal = totals.get(date) || 0
      totals.set(date, currentTotal + intake.amount)
    })

    const totalsArray: DailyTotal[] = Array.from(totals.entries())
      .map(([date, total]) => ({
        date,
        total,
      }))
      .sort((a, b) => b.date.localeCompare(a.date)) // Sort by date, newest first

    setDailyTotals(totalsArray)

    // Calculate today's total from intakes
    const today = new Date().toISOString().split('T')[0]
    const calculatedTodayTotal = totals.get(today) || 0

    // Only update if we're not using an initialWaterIntake or if the calculated total is greater
    if (!initialWaterIntake || calculatedTodayTotal > initialWaterIntake) {
      setTodayTotal(calculatedTodayTotal)
    }
  }, [intakes, initialWaterIntake])

  // Add new water intake
  const addWaterIntake = async () => {
    if (newAmount <= 0) return
    setIsLoading(true)

    const newIntake: WaterIntake = {
      id: Date.now().toString(),
      amount: newAmount,
      timestamp: new Date().toISOString(),
    }

    // Add to local state
    const updatedIntakes = [...intakes, newIntake]
    setIntakes(updatedIntakes)

    // Calculate new total
    const newTotal = todayTotal + newAmount
    setTodayTotal(newTotal)

    // If we have a dietId, update the water intake on the server
    if (dietId) {
      try {
        await updateWaterIntake(dietId, newTotal, {
          onSuccess: () => {
            if (onUpdate) onUpdate(newTotal)
          },
          onError: () => {
            // Revert the local change if the server update fails
            setIntakes(intakes)
            setTodayTotal(todayTotal)
          },
          onFinish: () => {
            setIsLoading(false)
          },
        })
      } catch (error) {
        toast.error('Failed to update water intake')
        // Revert the local change
        setIntakes(intakes)
        setTodayTotal(todayTotal)
        setIsLoading(false)
      }
    } else {
      setIsLoading(false)
    }
  }

  // Increment/decrement amount by 50ml
  const adjustAmount = (amount: number) => {
    const newValue = Math.max(50, newAmount + amount)
    setNewAmount(newValue)
  }

  // Reset today's intake
  const resetToday = async () => {
    if (confirm("Are you sure you want to reset today's water intake?")) {
      setIsLoading(true)

      const today = new Date().toISOString().split('T')[0]
      const filteredIntakes = intakes.filter((intake) => !intake.timestamp.startsWith(today))
      setIntakes(filteredIntakes)

      // If we have a dietId, update the water intake on the server
      if (dietId) {
        try {
          await updateWaterIntake(dietId, 0, {
            onSuccess: () => {
              if (onUpdate) onUpdate(0)
              setTodayTotal(0)
            },
            onError: () => {
              // Revert the local change if the server update fails
              setIntakes(intakes)
            },
            onFinish: () => {
              setIsLoading(false)
            },
          })
        } catch (error) {
          toast.error('Failed to reset water intake')
          // Revert the local change
          setIntakes(intakes)
          setIsLoading(false)
        }
      } else {
        setTodayTotal(0)
        setIsLoading(false)
      }
    }
  }

  // Delete a specific intake
  const deleteIntake = async (id: string) => {
    setIsLoading(true)

    // Find the intake to delete
    const intakeToDelete = intakes.find((intake) => intake.id === id)
    if (!intakeToDelete) {
      setIsLoading(false)
      return
    }

    // Remove from local state
    const filteredIntakes = intakes.filter((intake) => intake.id !== id)
    setIntakes(filteredIntakes)

    // Update today's total
    const newTotal = Math.max(0, todayTotal - intakeToDelete.amount)
    setTodayTotal(newTotal)

    // If we have a dietId, update the water intake on the server
    if (dietId) {
      try {
        await updateWaterIntake(dietId, newTotal, {
          onSuccess: () => {
            if (onUpdate) onUpdate(newTotal)
          },
          onError: () => {
            // Revert the local change if the server update fails
            setIntakes(intakes)
            setTodayTotal(todayTotal)
          },
          onFinish: () => {
            setIsLoading(false)
          },
        })
      } catch (error) {
        toast.error('Failed to update water intake')
        // Revert the local change
        setIntakes(intakes)
        setTodayTotal(todayTotal)
        setIsLoading(false)
      }
    } else {
      setIsLoading(false)
    }
  }

  // Calculate progress percentage
  const progressPercentage = getProgressPercentage(todayTotal)

  // Get encouraging message
  const { message, color } = getEncouragingMessage(progressPercentage)

  // Calculate filled droplets
  const filledDroplets = Math.floor(todayTotal / DROPLET_VALUE)
  const partialFill = (todayTotal % DROPLET_VALUE) / DROPLET_VALUE

  // Get today's intakes
  const todayIntakes = intakes
    .filter((intake) => {
      const intakeDate = new Date(intake.timestamp).toISOString().split('T')[0]
      const today = new Date().toISOString().split('T')[0]
      return intakeDate === today
    })
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

  // Get recent days for history
  const recentDays = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(new Date(), i).toISOString().split('T')[0]
    const total = dailyTotals.find((day) => day.date === date)?.total || 0
    return {
      date,
      total,
      percentage: getProgressPercentage(total),
    }
  })

  return (
    <Card className="shadow-lg border-blue-100 rounded-lg overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 border-b border-blue-100">
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="text-blue-800">Water Intake</CardTitle>
            <CardDescription>Track your daily hydration</CardDescription>
          </div>
        </div>
      </CardHeader>

      <Tabs defaultValue="today" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-2 mx-4 mt-4">
          <TabsTrigger value="today">Today</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="today" className="space-y-4">
          <CardContent className="pt-6">
            {/* Visual representation with droplets */}
            <div className="flex justify-center mb-6 relative">
              <div className="flex space-x-4">
                {[...Array(4)].map((_, index) => {
                  let fillPercentage = 0

                  if (index < filledDroplets) {
                    fillPercentage = 100
                  } else if (index === filledDroplets) {
                    fillPercentage = partialFill * 100
                  }

                  return (
                    <div key={index} className="relative">
                      <Droplet className="h-12 w-12 text-blue-100" strokeWidth={1.5} />
                      <div
                        className="absolute bottom-0 left-0 right-0 bg-blue-500 transition-all duration-500 ease-in-out"
                        style={{
                          height: `${fillPercentage}%`,
                          borderRadius: '0 0 50% 50%',
                          opacity: 0.8,
                        }}
                      />
                    </div>
                  )
                })}
              </div>

              <div className="absolute -top-2 right-0">
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  {todayTotal} / {DAILY_GOAL} ml
                </Badge>
              </div>
            </div>

            {/* Progress bar */}
            <div className="space-y-2 mb-6">
              <Progress value={progressPercentage} className="h-2" />
              <p className={`text-center text-sm font-medium ${color}`}>{message}</p>
            </div>

            {/* Input for new water intake */}
            <div className="flex items-center space-x-2 mb-6">
              <Button
                variant="outline"
                size="icon"
                onClick={() => adjustAmount(-50)}
                className="text-blue-600"
                disabled={isLoading}
              >
                <Minus className="h-4 w-4" />
              </Button>

              <div className="flex-1 relative">
                <Input
                  type="number"
                  min="50"
                  step="50"
                  value={newAmount}
                  onChange={(e) => setNewAmount(Number(e.target.value))}
                  className="pr-10 text-center"
                  disabled={isLoading}
                />
                <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-gray-500">
                  ml
                </span>
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={() => adjustAmount(50)}
                className="text-blue-600"
                disabled={isLoading}
              >
                <Plus className="h-4 w-4" />
              </Button>

              <Button
                onClick={addWaterIntake}
                className="bg-blue-600 hover:bg-blue-700"
                disabled={isLoading}
              >
                <Cup className="h-4 w-4 mr-2" />
                Add
              </Button>
            </div>

            {/* Quick add buttons */}
            <div className="flex justify-center space-x-2 mb-4">
              {[100, 250, 500].map((amount) => (
                <Button
                  key={amount}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setNewAmount(amount)
                    // Auto-add after a short delay
                    setTimeout(() => {
                      addWaterIntake()
                    }, 100)
                  }}
                  className="text-blue-600 border-blue-200"
                  disabled={isLoading}
                >
                  {amount} ml
                </Button>
              ))}
            </div>

            {/* Today's entries */}
            {todayIntakes.length > 0 && (
              <div className="space-y-2 mt-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-medium text-gray-700">Today's Entries</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={resetToday}
                    className="text-red-500 h-8 px-2"
                    disabled={isLoading}
                  >
                    <RefreshCw className="h-3 w-3 mr-1" />
                    Reset
                  </Button>
                </div>
                <Separator />
                <div className="max-h-40 overflow-y-auto pr-1 space-y-2">
                  {todayIntakes.map((intake) => (
                    <div
                      key={intake.id}
                      className="flex justify-between items-center p-2 rounded-md bg-blue-50 hover:bg-blue-100 transition-colors"
                    >
                      <div className="flex items-center">
                        <Cup className="h-4 w-4 text-blue-500 mr-2" />
                        <span className="text-sm font-medium">{intake.amount} ml</span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-xs text-gray-500 mr-2">
                          {format(new Date(intake.timestamp), 'h:mm a')}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteIntake(intake.id)}
                          className="h-6 w-6 p-0 text-red-400 hover:text-red-600 hover:bg-red-50"
                          disabled={isLoading}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </TabsContent>

        <TabsContent value="history">
          <CardContent className="pt-6 pb-6">
            <h3 className="text-sm font-medium text-gray-700 mb-4">7-Day History</h3>

            <div className="space-y-4">
              {recentDays.map((day) => (
                <div key={day.date} className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{formatDate(day.date)}</span>
                    <span className="text-sm text-gray-500">{day.total} ml</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Progress value={day.percentage} className="h-2 flex-1" />
                    <span className="text-xs font-medium text-gray-500 w-8 text-right">
                      {day.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </TabsContent>
      </Tabs>

      <CardFooter className="bg-blue-50 border-t border-blue-100 flex justify-between">
        <div className="text-xs text-gray-500">Daily Goal: {DAILY_GOAL} ml</div>
        <div className="text-xs text-blue-600 font-medium">{progressPercentage}% Complete</div>
      </CardFooter>
    </Card>
  )
}
