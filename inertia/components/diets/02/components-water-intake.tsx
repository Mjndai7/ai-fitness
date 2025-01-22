"use client"

import { useState } from "react"
import { Edit2, TrendingUp, TrendingDown, Minus, ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "~/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "~/components/ui/dialog"
import { Input } from "~/components/ui/input"
import WaterIntakeDisplay from "~/components/main/WaterIntakeCard"

// Dummy data for water intake (last 7 days)
const dummyWaterIntake = [
  { id: 1, date: "2023-05-01", amount: 6 },
  { id: 2, date: "2023-05-02", amount: 5 },
  { id: 3, date: "2023-05-03", amount: 7 },
  { id: 4, date: "2023-05-04", amount: 8 },
  { id: 5, date: "2023-05-05", amount: 6 },
  { id: 6, date: "2023-05-06", amount: 7 },
  { id: 7, date: "2023-05-07", amount: 9 }, // Today's date
]

export default function WaterIntake() {
  const [waterIntake, setWaterIntake] = useState(dummyWaterIntake)
  const [editingEntry, setEditingEntry] = useState<{ id: number; amount: number } | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [showWeeklyIntake, setShowWeeklyIntake] = useState(false)

  const todayIntake = waterIntake[waterIntake.length - 1]
  const yesterdayIntake = waterIntake[waterIntake.length - 2]

  const handleUpdateWaterIntake = (id: number, newAmount: number) => {
    setWaterIntake(waterIntake.map((entry) => (entry.id === id ? { ...entry, amount: newAmount } : entry)))
    setEditingEntry(null)
    setDialogOpen(false)
  }

  const getWeeklyTrend = () => {
    const weekTotal = waterIntake.reduce((sum, entry) => sum + entry.amount, 0)
    const avgDaily = weekTotal / 7
    if (avgDaily >= 8) return { emoji: "🌊", text: "Excellent! You're meeting your daily goal." }
    if (avgDaily >= 6) return { emoji: "💧", text: "Good progress! Almost there." }
    if (avgDaily >= 4) return { emoji: "💦", text: "You're on your way. Keep it up!" }
    return { emoji: "🚰", text: "Let's work on increasing your water intake." }
  }

  const getDailyTrend = (today: number, yesterday: number) => {
    if (today > yesterday) return { icon: TrendingUp, color: "text-green-500" }
    if (today < yesterday) return { icon: TrendingDown, color: "text-red-500" }
    return { icon: Minus, color: "text-yellow-500" }
  }

  const weeklyTrend = getWeeklyTrend()
  const dailyTrend = getDailyTrend(todayIntake.amount, yesterdayIntake.amount)
  const DailyTrendIcon = dailyTrend.icon

  return (
    <Card className="w-full mx-auto">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-2xl font-bold">Water Intake</CardTitle>
      </CardHeader>
      <CardContent>
        <WaterIntakeDisplay
          waterIntake={todayIntake.amount}
          sufficiencyLevel={todayIntake.amount >= 8 ? "Sufficient" : todayIntake.amount >= 6 ? "Moderate" : "Low"}
        />
        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Today's trend:</span>
            <div className="flex items-center">
              <DailyTrendIcon className={`h-5 w-5 ${dailyTrend.color} mr-1`} />
              <span className="text-sm">
                {todayIntake.amount > yesterdayIntake.amount
                  ? "Increased"
                  : todayIntake.amount < yesterdayIntake.amount
                    ? "Decreased"
                    : "No change"}{" "}
                from yesterday
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Weekly trend:</span>
            <div className="flex items-center">
              <span className="text-2xl mr-2">{weeklyTrend.emoji}</span>
              <span className="text-sm">{weeklyTrend.text}</span>
            </div>
          </div>
        </div>
        <div className="mt-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold">This Week's Water Intake</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowWeeklyIntake(!showWeeklyIntake)}
              className="text-gray-500 hover:text-blue-500"
            >
              {showWeeklyIntake ? (
                <>
                  <ChevronUp className="h-4 w-4 mr-1" />
                  Hide
                </>
              ) : (
                <>
                  <ChevronDown className="h-4 w-4 mr-1" />
                  Show
                </>
              )}
            </Button>
          </div>
          {showWeeklyIntake && (
            <div className="space-y-2">
              {waterIntake.map((entry, index) => (
                <div key={entry.id} className="flex items-center justify-between py-2 border-b last:border-b-0">
                  <span className="text-sm">{entry.date}</span>
                  <div className="flex items-center">
                    <span className="text-sm font-medium mr-2">{entry.amount} cups</span>
                    {index === waterIntake.length - 1 && (
                      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-gray-500 hover:text-blue-500"
                            onClick={() => setEditingEntry(entry)}
                          >
                            <Edit2 className="h-4 w-4" />
                            <span className="sr-only">Edit today's water intake</span>
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                          <DialogHeader>
                            <DialogTitle>Update Today's Water Intake</DialogTitle>
                          </DialogHeader>
                          <form
                            onSubmit={(e) => {
                              e.preventDefault()
                              if (editingEntry) {
                                handleUpdateWaterIntake(editingEntry.id, editingEntry.amount)
                              }
                            }}
                          >
                            <div className="grid gap-4 py-4">
                              <div className="flex items-center gap-4">
                                <Input
                                  id="amount"
                                  type="number"
                                  value={editingEntry?.amount || ""}
                                  onChange={(e) =>
                                    setEditingEntry((prev) =>
                                      prev ? { ...prev, amount: Number(e.target.value) } : null,
                                    )
                                  }
                                  min="0"
                                  className="col-span-3"
                                />
                                <Button type="submit">Update</Button>
                              </div>
                            </div>
                          </form>
                        </DialogContent>
                      </Dialog>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

