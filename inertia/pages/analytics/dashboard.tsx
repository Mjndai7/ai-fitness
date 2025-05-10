'use client'

import { useState } from 'react'
import type React from 'react'
import { Link, usePage } from '@inertiajs/react'
import {
  MdCalendarMonth,
  MdAdd,
  MdWarning,
  MdKeyboardArrowLeft,
  MdKeyboardArrowRight,
  MdBugReport,
  MdAccessTime,
  MdRestaurant,
  MdFitnessCenter,
  MdLocalFireDepartment,
  MdFreeBreakfast,
  MdLunchDining,
  MdDinnerDining,
  MdFastfood,
} from 'react-icons/md'
import type { AnalyticsData } from '~/types/analytics'
import type { Diet } from '~/types/diet'
import AuthLayout from '~/layouts/auth'
import { DateTime } from 'luxon'
import { Button } from '~/components/ui/button'
import type { Challenge } from '~/utils/types'
import TabNavigation from '~/components/TabNavigation'

interface PageProps {
  analytics?: AnalyticsData
  userId: number
  diets?: Diet[]
  challenges?: Challenge[]
  errors?: {
    message?: string
    detail?: string
    flash?: string
  }
  user: {
    firstName: string
    [key: string]: any
  }
}

const getIconForType = (type: string) => {
  switch (type.toLowerCase()) {
    case 'breakfast':
      return <MdFreeBreakfast className="w-4 h-4 sm:w-5 sm:h-5" />
    case 'lunch':
      return <MdLunchDining className="w-4 h-4 sm:w-5 sm:h-5" />
    case 'dinner':
      return <MdDinnerDining className="w-4 h-4 sm:w-5 sm:h-5" />
    case 'snack':
    case 'snacks':
      return <MdFastfood className="w-4 h-4 sm:w-5 sm:h-5" />
    default:
      return <MdRestaurant className="w-4 h-4 sm:w-5 sm:h-5" />
  }
}

const currentTab = 'analytics' // or derive from URL
const tabs = [
  { label: 'Detailed Stats', href: '/analytics', isActive: currentTab === 'analytics' },
  { label: 'Activity overview', href: '/activity', isActive: currentTab === 'activity' },
]

const Dashboard: React.FC = () => {
  // Get page props using Inertia's usePage hook
  const page = usePage<PageProps>()
  const { analytics, userId, diets = [], challenges = [], errors, user } = page.props

  // Debug state to show raw data
  const [showDebug, setShowDebug] = useState(false)

  // State for period selection
  const [selectedPeriod, setSelectedPeriod] = useState<'day' | 'week' | 'month'>(
    (analytics?.period as 'day' | 'week' | 'month') || 'day'
  )

  // State for active tab in recent activities
  const [activeTab, setActiveTab] = useState<'meals' | 'workouts'>('meals')

  // Parse the start date from analytics or use current date
  const [selectedDate, setSelectedDate] = useState(() => {
    if (analytics?.startDate) {
      return DateTime.fromISO(analytics.startDate).toJSDate()
    }
    return new Date()
  })

  // Format number with commas
  const formatNumber = (num: number) => {
    return num.toLocaleString('en-US')
  }

  // Format date for API requests
  const formatDateForApi = (date: Date) => {
    return DateTime.fromJSDate(date).toISODate()
  }

  // Format time from database format
  const formatTime = (timeString: string | null) => {
    if (!timeString) return ''

    // If it's already in HH:MM format, convert to AM/PM
    if (timeString.includes(':')) {
      const [hours, minutes] = timeString.split(':').map(Number)
      const period = hours >= 12 ? 'PM' : 'AM'
      const displayHours = hours % 12 || 12
      return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`
    }

    return timeString
  }

  // Generate week days for the calendar
  const generateWeekDays = () => {
    const days = []
    // If period is month, show the whole month
    if (selectedPeriod === 'month') {
      const startOfMonth = DateTime.fromJSDate(selectedDate).startOf('month')
      const endOfMonth = DateTime.fromJSDate(selectedDate).endOf('month')
      let currentDay = startOfMonth

      while (currentDay <= endOfMonth) {
        const jsDate = currentDay.toJSDate()
        const isToday = currentDay.toISODate() === DateTime.now().toISODate()
        const isSelected = currentDay.toISODate() === DateTime.fromJSDate(selectedDate).toISODate()

        days.push({
          date: currentDay.day,
          day: currentDay.toFormat('ccc'),
          isToday,
          isSelected,
          fullDate: jsDate,
        })

        currentDay = currentDay.plus({ days: 1 })
      }
      return days
    }

    // For day or week view
    const startDate = DateTime.fromJSDate(selectedDate)
    const startOfWeek = startDate.startOf('week')

    for (let i = 0; i < 7; i++) {
      const currentDay = startOfWeek.plus({ days: i })
      const jsDate = currentDay.toJSDate()
      const isToday = currentDay.toISODate() === DateTime.now().toISODate()
      const isSelected = currentDay.toISODate() === DateTime.fromJSDate(selectedDate).toISODate()

      days.push({
        date: currentDay.day,
        day: currentDay.toFormat('ccc'),
        isToday,
        isSelected,
        fullDate: jsDate,
      })
    }

    return days
  }

  // Navigate to previous period
  const goToPreviousPeriod = () => {
    const current = DateTime.fromJSDate(selectedDate)
    let newDate

    switch (selectedPeriod) {
      case 'day':
        newDate = current.minus({ days: 1 })
        break
      case 'week':
        newDate = current.minus({ weeks: 1 })
        break
      case 'month':
        newDate = current.minus({ months: 1 })
        break
    }

    setSelectedDate(newDate.toJSDate())
    updateAnalytics(newDate.toJSDate(), selectedPeriod)
  }

  // Navigate to next period
  const goToNextPeriod = () => {
    const current = DateTime.fromJSDate(selectedDate)
    let newDate

    switch (selectedPeriod) {
      case 'day':
        newDate = current.plus({ days: 1 })
        break
      case 'week':
        newDate = current.plus({ weeks: 1 })
        break
      case 'month':
        newDate = current.plus({ months: 1 })
        break
    }

    setSelectedDate(newDate.toJSDate())
    updateAnalytics(newDate.toJSDate(), selectedPeriod)
  }

  // Update analytics when date or period changes
  const updateAnalytics = (date: Date, period: 'day' | 'week' | 'month') => {
    const dateStr = formatDateForApi(date)
    window.location.href = `/analytics?date=${dateStr}&period=${period}`
  }

  // Handle date selection
  const handleDateSelect = (date: Date) => {
    setSelectedDate(date)
    updateAnalytics(date, selectedPeriod)
  }

  // Handle period change
  const handlePeriodChange = (period: 'day' | 'week' | 'month') => {
    setSelectedPeriod(period)
    updateAnalytics(selectedDate, period)
  }

  // Filter diet activities for the selected date
  const getFilteredDietActivities = () => {
    if (!diets || diets.length === 0) {
      return []
    }

    const selectedDateStr = DateTime.fromJSDate(selectedDate).toISODate()

    // More flexible date matching to handle different formats
    const filtered = diets.filter((diet) => {
      // Try different date formats and properties
      const dietDay = diet.day || diet.created_at?.split('T')[0]

      // Check if the diet's day matches the selected date in any format
      return (
        dietDay === selectedDateStr ||
        DateTime.fromISO(dietDay || '').toISODate() === selectedDateStr ||
        DateTime.fromFormat(dietDay || '', 'yyyy-MM-dd').toISODate() === selectedDateStr
      )
    })

    // Sort by time if available
    return filtered.sort((a, b) => {
      if (!a.time || !b.time) return 0
      return a.time.localeCompare(b.time)
    })
  }

  // Filter challenge activities for the selected date
  const getFilteredChallengeActivities = () => {
    if (!challenges || challenges.length === 0) {
      return []
    }

    const selectedDateStr = DateTime.fromJSDate(selectedDate).toISODate()

    // More flexible date matching
    const filtered = challenges.filter((challenge) => {
      // Try different date formats and properties
      const challengeDay = challenge.scheduled_day || challenge.created_at?.split('T')[0]

      // Check if the challenge's day matches the selected date in any format
      return (
        challengeDay === selectedDateStr ||
        DateTime.fromISO(challengeDay || '').toISODate() === selectedDateStr ||
        DateTime.fromFormat(challengeDay || '', 'yyyy-MM-dd').toISODate() === selectedDateStr
      )
    })

    // Sort by time if available
    return filtered.sort((a, b) => {
      if (!a.time || !b.time) return 0
      return a.time.localeCompare(b.time)
    })
  }

  // Group diet activities by meal type
  const getMealsByType = () => {
    const filteredDiets = getFilteredDietActivities()
    const mealGroups: Record<string, { totalCalories: number; meals: Diet[] }> = {}

    filteredDiets.forEach((diet) => {
      const mealType = diet.mealType?.toLowerCase() || 'other'

      if (!mealGroups[mealType]) {
        mealGroups[mealType] = { totalCalories: 0, meals: [] }
      }

      mealGroups[mealType].totalCalories += diet.calories || 0
      mealGroups[mealType].meals.push(diet)
    })

    return mealGroups
  }

  // Get meal type color
  const getMealTypeColor = (mealType: string) => {
    switch (mealType?.toLowerCase()) {
      case 'breakfast':
        return 'bg-green-100'
      case 'lunch':
        return 'bg-yellow-100'
      case 'dinner':
        return 'bg-blue-100'
      case 'snack':
      case 'snacks':
        return 'bg-purple-100'
      default:
        return 'bg-gray-100'
    }
  }

  // Get exercise type color
  const getExerciseTypeColor = (exerciseType: string | null) => {
    switch (exerciseType?.toLowerCase()) {
      case 'cardio':
        return 'bg-red-100'
      case 'strength training':
        return 'bg-blue-100'
      case 'flexibility':
        return 'bg-green-100'
      case 'balance':
        return 'bg-yellow-100'
      default:
        return 'bg-purple-100'
    }
  }

  // Calculate calories burned for a challenge
  const calculateCaloriesBurned = (challenge: Challenge) => {
    const durationInMinutes = challenge.duration
      ? Number.parseInt(challenge.duration.split(':')[0]) * 60 +
        Number.parseInt(challenge.duration.split(':')[1])
      : 0

    let caloriesPerMinute = 5 // Default

    switch (challenge.preferredExercise?.toLowerCase()) {
      case 'cardio':
        caloriesPerMinute = 10
        break
      case 'strength training':
        caloriesPerMinute = 8
        break
      case 'flexibility':
        caloriesPerMinute = 5
        break
      case 'balance':
        caloriesPerMinute = 4
        break
    }

    return durationInMinutes * caloriesPerMinute
  }

  // Calculate macronutrient percentages
  const calculateMacroPercentages = () => {
    const filteredDiets = getFilteredDietActivities()

    let totalProtein = 0
    let totalCarbs = 0
    let totalFat = 0

    filteredDiets.forEach((diet) => {
      totalProtein += diet.proteins || 0
      totalCarbs += diet.carbs || 0
      totalFat += diet.fats || 0
    })

    const totalGrams = totalProtein + totalCarbs + totalFat

    if (totalGrams === 0) return { protein: 0, carbs: 0, fat: 0 }

    return {
      protein: Math.round((totalProtein / totalGrams) * 100),
      carbs: Math.round((totalCarbs / totalGrams) * 100),
      fat: Math.round((totalFat / totalGrams) * 100),
    }
  }

  // Prepare data for the calorie chart
  const prepareChartData = () => {
    if (!analytics?.dailyBreakdown || analytics.dailyBreakdown.length === 0) {
      return []
    }

    return analytics.dailyBreakdown.map((day) => ({
      date: DateTime.fromISO(day.date).toFormat('ccc'),
      calories: day.caloriesConsumed,
    }))
  }

  // Find the maximum calorie value for the chart
  const getMaxCalorieValue = () => {
    if (!analytics?.dailyBreakdown || analytics.dailyBreakdown.length === 0) {
      return 1000
    }

    const max = Math.max(...analytics.dailyBreakdown.map((day) => day.caloriesConsumed))
    return Math.max(max, 1000) // Ensure we have a reasonable minimum
  }

  const weekDays = generateWeekDays()
  const mealsByType = getMealsByType()
  const macroPercentages = calculateMacroPercentages()
  const chartData = prepareChartData()
  const maxCalorieValue = getMaxCalorieValue()
  const filteredDiets = getFilteredDietActivities()
  const filteredChallenges = getFilteredChallengeActivities()

  // Get calorie data
  const caloriesConsumed = analytics?.caloriesConsumed || 0
  const targetCalories = analytics?.targetCaloricIntake || 0
  const remainingCalories = targetCalories - caloriesConsumed

  // Calculate progress percentage for the circular indicator
  const calorieProgress =
    targetCalories > 0 ? Math.min(Math.round((caloriesConsumed / targetCalories) * 100), 100) : 0

  // Calculate the stroke-dasharray and stroke-dashoffset for the SVG circle
  const calculateCircleValues = () => {
    const radius = 40
    const circumference = 2 * Math.PI * radius

    return {
      circumference,
      dashoffset: circumference - (calorieProgress / 100) * circumference,
    }
  }

  const { circumference, dashoffset } = calculateCircleValues()

  return (
    <AuthLayout>
      <div className="flex flex-col bg-gray-50 max-w-5xl mx-auto w-full bg-white min-h-screen">
        {/* Header with user greeting */}
        <div className="p-4 bg-gray-50/80">
          <div className="w-10 h-10 rounded-full bg-brand flex items-center justify-center my-2">
            <span className="font-medium text-green-700 uppercase">
              {user?.firstName?.[0] || 'U'}
            </span>
          </div>
          <div className="flex items-start mt-4 gap-2">
            <div>
              <h1 className="font-semibold text-2xl leading-[20px]">
                Hello, {user?.firstName || 'User'}!
              </h1>
              <p className="text-md text-gray-500">Complete your daily nutrition</p>
            </div>
          </div>
        </div>
        <div className="flex mx-auto">
          <TabNavigation tabs={tabs} />
        </div>

        {/* Date selector */}
        <div className="sticky top-0 z-10 bg-white border-b shadow-sm">
          {/* Period selector */}
          <div className="flex justify-center gap-2 p-2 border-b ">
            <Button
              variant={selectedPeriod === 'day' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handlePeriodChange('day')}
              className="text-xs h-7 px-3 rounded-xl"
            >
              Day
            </Button>
            <Button
              variant={selectedPeriod === 'week' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handlePeriodChange('week')}
              className="text-xs h-7 px-3 rounded-xl"
            >
              Week
            </Button>
            <Button
              variant={selectedPeriod === 'month' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handlePeriodChange('month')}
              className="text-xs h-7 px-3 rounded-xl"
            >
              Month
            </Button>
          </div>

          {/* Calendar Navigation */}
          <div className="flex items-center justify-between p-2">
            <button className="p-2 rounded-full hover:bg-gray-100" onClick={goToPreviousPeriod}>
              <MdKeyboardArrowLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-1 overflow-x-auto">
              {weekDays.map((day, index) => (
                <div
                  key={index}
                  className={`flex flex-col items-center cursor-pointer mx-1 min-w-[32px]`}
                  onClick={() => handleDateSelect(day.fullDate)}
                >
                  <div className="text-xs text-gray-500">{day.day}</div>
                  <div
                    className={`flex items-center justify-center w-7 h-7 mt-1 rounded-full ${
                      day.isSelected
                        ? 'bg-purple-500 text-white'
                        : day.isToday
                          ? 'border border-purple-500'
                          : ''
                    }`}
                  >
                    {day.date}
                  </div>
                </div>
              ))}
            </div>
            <button className="p-2 rounded-full hover:bg-gray-100" onClick={goToNextPeriod}>
              <MdKeyboardArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Error messages */}
        {errors?.message && (
          <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg mx-4 mt-4">
            <div className="flex items-center gap-2">
              <div className="rounded-full bg-red-100 p-1">
                <MdWarning className="h-4 w-4 text-red-500" />
              </div>
              <p className="font-medium">{errors.message}</p>
            </div>
            {errors.detail && <p className="text-sm mt-2 text-red-700">{errors.detail}</p>}
          </div>
        )}

        {/* Meal Cards */}
        <div className="p-4 grid grid-cols-2 lg:grid-cols-4 gap-4 ">
          {Object.entries(mealsByType).length > 0 ? (
            Object.entries(mealsByType).map(([type, data], index) => (
              <div key={type} className="bg-white p-3 rounded-3xl border border-gray-100">
                <div className="flex items-start mb-2">
                  <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-green-100 flex items-center justify-center">
                    {getIconForType(type)}
                  </div>
                </div>
                <div className="mb-1">
                  <div className="text-xs sm:text-sm text-gray-500 font-medium capitalize">
                    Total {type}
                  </div>
                </div>
                <div className="text-base sm:text-xl font-semibold mb-2">
                  {data.totalCalories} <span className="text-xs sm:text-sm">kcal</span>
                </div>
              </div>
            ))
          ) : (
            <>
              {['Breakfast', 'Lunch', 'Dinner'].map((label) => (
                <div
                  key={label}
                  className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm"
                >
                  <div className="flex items-start mb-2">
                    <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-yellow-100 flex items-center justify-center">
                      {getIconForType(label)}
                    </div>
                  </div>
                  <div className="mb-1">
                    <div className="text-xs sm:text-sm text-gray-500 font-medium">
                      Total {label}
                    </div>
                  </div>
                  <div className="text-base sm:text-xl font-semibold mb-2">
                    0 <span className="text-xs sm:text-sm">kcal</span>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
        <div className="md:flex col gap-4 px-4">
          {/* Food Log Focus */}
          <div className="w-full py-4">
            <div className="px-4 border border-gray-200 rounded-3xl p-4 ">
              <div className="text-md font-bold mb-2">Food Log Focus</div>

              <div className="flex justify-between mb-2">
                <div>
                  <div className="text-xs text-gray-500">Remaining</div>
                  <div className="font-medium">{formatNumber(remainingCalories)}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-500">Target</div>
                  <div className="font-medium">{formatNumber(targetCalories)}</div>
                </div>
              </div>

              {/* Circular Progress */}
              <div className="flex justify-center my-1">
                <div className="relative w-40 h-40">
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    {/* Background circle */}
                    <circle
                      className="text-gray-100"
                      strokeWidth="8"
                      stroke="currentColor"
                      fill="transparent"
                      r="40"
                      cx="50 "
                      cy="50"
                    />
                    {/* Progress circle */}
                    <circle
                      className="text-purple-400"
                      strokeWidth="8"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashoffset}
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="transparent"
                      r="40"
                      cx="50"
                      cy="50"
                      transform="rotate(-90 50 50)"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-2xl font-medium">{formatNumber(caloriesConsumed)}</div>
                    <div className="text-xs text-gray-500">Consumed</div>
                  </div>
                </div>
              </div>

              {/* Macronutrients */}
              <div className="grid grid-cols-3 gap-4 mt-4">
                <div className="text-center">
                  <div className="flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                      <span className="text-red-600 text-xs font-medium">P</span>
                    </div>
                  </div>
                  <div className="mt-1">
                    <div className="text-sm font-medium">
                      {formatNumber(
                        filteredDiets.reduce((sum, diet) => sum + (diet.proteins || 0), 0)
                      )}{' '}
                      <span className="text-xs text-gray-500">({macroPercentages.protein}%)</span>
                    </div>
                    <div className="text-xs text-gray-500">Protein</div>
                  </div>
                </div>

                <div className="text-center">
                  <div className="flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-blue-600 text-xs font-medium">C</span>
                    </div>
                  </div>
                  <div className="mt-1">
                    <div className="text-sm font-medium">
                      {formatNumber(
                        filteredDiets.reduce((sum, diet) => sum + (diet.carbs || 0), 0)
                      )}{' '}
                      <span className="text-xs text-gray-500">({macroPercentages.carbs}%)</span>
                    </div>
                    <div className="text-xs text-gray-500">Carbs</div>
                  </div>
                </div>

                <div className="text-center">
                  <div className="flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                      <span className="text-green-600 text-xs font-medium">F</span>
                    </div>
                  </div>
                  <div className="mt-1">
                    <div className="text-sm font-medium">
                      {formatNumber(filteredDiets.reduce((sum, diet) => sum + (diet.fats || 0), 0))}{' '}
                      <span className="text-xs text-gray-500">({macroPercentages.fat}%)</span>
                    </div>
                    <div className="text-xs text-gray-500">Fat</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-[1800px] h-auto ">
            {/* Calorie Chart */}
            {chartData.length > 0 && (
              <div className="px-4 mt-4 border border-gray-200 rounded-3xl p-4">
                <div className="text-sm font-medium mb-2">Weekly Calories</div>
                <div className="relative h-auto min-h-[200px] md:min-h-[270px] lg:min-h-[300px] flex items-end border-l border-gray-200">
                  {/* Gridlines */}
                  <div className="absolute inset-0 flex flex-col justify-between z-0">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="border-t border-dashed border-gray-200 w-full" />
                    ))}
                  </div>

                  {/* Bars */}
                  {chartData.map((day, index) => {
                    const height = (day.calories / maxCalorieValue) * 100
                    return (
                      <div key={index} className="flex-1 flex flex-col items-center relative z-10">
                        <div className="text-xs text-gray-500 mb-1">{day.date}</div>
                        <div className="w-full px-1">
                          <div
                            className="bg-purple-400 rounded-t-sm w-full"
                            style={{ height: `${height}%` }}
                          ></div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Recent Activities - Tabbed Interface */}
        <div className="px-4 mt-4 pb-20">
          {/* Tab Navigation */}
          <div className="flex border-b mb-2">
            <button
              className={`flex-1 py-2 text-center text-sm font-medium ${
                activeTab === 'meals'
                  ? 'text-purple-500 border-b-2 border-purple-500'
                  : 'text-gray-500'
              }`}
              onClick={() => setActiveTab('meals')}
            >
              <div className="flex items-center justify-center gap-1">
                <MdRestaurant className="h-4 w-4" />
                <span>Meals</span>
              </div>
            </button>
            <button
              className={`flex-1 py-2 text-center text-sm font-medium ${
                activeTab === 'workouts'
                  ? 'text-purple-500 border-b-2 border-purple-500'
                  : 'text-gray-500'
              }`}
              onClick={() => setActiveTab('workouts')}
            >
              <div className="flex items-center justify-center gap-1">
                <MdFitnessCenter className="h-4 w-4" />
                <span>Workouts</span>
              </div>
            </button>
          </div>

          {/* Meals Tab Content */}
          {activeTab === 'meals' && (
            <div className="space-y-3">
              {filteredDiets.length > 0 ? (
                filteredDiets.slice(0, 3).map((diet) => (
                  <div
                    key={diet.id}
                    className={`${getMealTypeColor(diet.mealType || 'other')} p-3 px-4 rounded-full flex justify-between items-center`}
                  >
                    <div>
                      <div className="font-medium mb-2">{diet.name}</div>
                      <div className="text-xs text-gray-600 flex items-center">
                        <MdAccessTime className="h-3 w-3 mr-1" />
                        {diet.mealType}
                      </div>
                    </div>
                    <div className="text-sm font-medium">{diet.calories} kcal</div>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 text-gray-500 text-sm">
                  No meals logged for today
                </div>
              )}
              {filteredDiets.length > 0 && (
                <Link href="/diets" className="block text-center text-xs text-purple-500 mt-2">
                  View all meals
                </Link>
              )}
            </div>
          )}

          {/* Workouts Tab Content */}
          {activeTab === 'workouts' && (
            <div className="space-y-2">
              {filteredChallenges.length > 0 ? (
                filteredChallenges.slice(0, 3).map((challenge) => (
                  <div
                    key={challenge.id}
                    className={`${getExerciseTypeColor(challenge.preferredExercise)} p-3 rounded-lg flex justify-between items-center`}
                  >
                    <div>
                      <div className="font-medium">{challenge.name}</div>
                      <div className="text-xs text-gray-600 flex items-center gap-2">
                        <span className="flex items-center">
                          <MdAccessTime className="h-3 w-3 mr-1" />
                          {formatTime(challenge.time)}
                        </span>
                        <span className="flex items-center">
                          <MdLocalFireDepartment className="h-3 w-3 mr-1" />
                          {calculateCaloriesBurned(challenge)} kcal
                        </span>
                      </div>
                    </div>
                    <div className="text-sm font-medium">{challenge.duration}</div>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 text-gray-500 text-sm">
                  No workouts logged for today
                </div>
              )}
              {filteredChallenges.length > 0 && (
                <Link
                  href="/challenges"
                  className="block text-center text-xs no-underline text-purple-500 mt-2"
                >
                  View all workouts
                </Link>
              )}
            </div>
          )}
        </div>

        {/* Add Button */}
        <div className="fixed bottom-4 right-4">
          <Link href={activeTab === 'meals' ? '/diets/create' : '/challenges/create'}>
            <Button size="icon" className="rounded-full h-12 w-12 shadow-lg">
              <MdAdd className="h-6 w-6" />
            </Button>
          </Link>
        </div>
      </div>
    </AuthLayout>
  )
}

export default Dashboard
