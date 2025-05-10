'use client'
import { Link } from '@inertiajs/react'
import type { PageProps } from '@inertiajs/core'
import type { Activity } from '~/types/activity'
import { Card, CardContent } from '~/components/ui/card'
import { Button } from '~/components/ui/button'
import AuthLayout from '~/layouts/auth'
import TabNavigation from '~/components/TabNavigation'
import {
  MdAddCircle,
  MdAccessTime,
  MdToday,
  MdDateRange,
  MdShowChart,
  MdFitnessCenter,
  MdDirectionsRun,
  MdHistory,
  MdArrowForward,
  MdKeyboardArrowLeft,
  MdKeyboardArrowRight,
  MdAdd,
  MdSettings,
} from 'react-icons/md'
import { Badge } from '~/components/ui/badge'
import { useState } from 'react'
import { Settings2Icon } from 'lucide-react'

interface DashboardStats {
  totals: {
    allTime: number
    today: number
    weekAvg: string
  }
  duration: {
    allTime: number
  }
  breakdowns: {
    byCategory: { category: string; total: number }[]
    byDiet: { name: string; total: number }[]
    byChallenge: { name: string; total: number }[]
  }
  lastActivity: Activity | null
}

interface ActivityIndexProps extends PageProps {
  activities: {
    data: Activity[]
    meta: {
      current_page: number
      last_page: number
    }
  }
  dashboard: DashboardStats
  user: User
}

interface User {
  firstName: string
  // Add other user properties as needed
}

export default function ActivityIndex({ activities, dashboard, user }: ActivityIndexProps) {
  const { totals, duration, breakdowns, lastActivity } = dashboard
  const currentTab = 'activity' // or derive from URL
  const tabs = [
    { label: 'Detailed Stats', href: '/analytics', isActive: currentTab === 'analytics' },
    { label: 'Activity overview', href: '/activity', isActive: currentTab === 'activity' },
  ]
  const [selectedDate, setSelectedDate] = useState(new Date())

  // Function to get appropriate icon for activity category
  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'workout':
      case 'exercise':
        return <MdFitnessCenter className="h-5 w-5" />
      case 'running':
      case 'jogging':
        return <MdDirectionsRun className="h-5 w-5" />
      default:
        return <MdHistory className="h-5 w-5" />
    }
  }

  // Format date to be more readable
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date)
  }

  // Format date for display in header
  const formatDateHeader = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
    }).format(date)
  }

  // Generate week days for the calendar
  const generateWeekDays = () => {
    const days = []
    const startDate = new Date(selectedDate)
    startDate.setDate(selectedDate.getDate() - 3)

    for (let i = 0; i < 7; i++) {
      const date = new Date(startDate)
      date.setDate(startDate.getDate() + i)
      const isToday = date.toDateString() === new Date().toDateString()
      const isSelected = date.toDateString() === selectedDate.toDateString()

      days.push({
        date: date.getDate(),
        day: new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date),
        isToday,
        isSelected,
        fullDate: date,
      })
    }
    return days
  }

  // Navigate to previous week
  const goToPreviousWeek = () => {
    const newDate = new Date(selectedDate)
    newDate.setDate(selectedDate.getDate() - 7)
    setSelectedDate(newDate)
  }

  // Navigate to next week
  const goToNextWeek = () => {
    const newDate = new Date(selectedDate)
    newDate.setDate(selectedDate.getDate() + 7)
    setSelectedDate(newDate)
  }

  // Generate time slots
  const generateTimeSlots = () => {
    const slots = []
    for (let hour = 1; hour <= 24; hour++) {
      const hourFormatted = hour <= 12 ? `${hour}:00 AM` : `${hour - 12}:00 PM`
      slots.push(hourFormatted)
    }
    return slots
  }

  // Get category color based on category
  const getCategoryColor = (category: string) => {
    switch (category?.toLowerCase()) {
      case 'running':
      case 'jogging':
        return 'bg-green-100'
      case 'workout':
      case 'exercise':
        return 'bg-green-100'
      case 'nutrition':
        return 'bg-yellow-100'
      default:
        return 'bg-gray-100'
    }
  }

  const weekDays = generateWeekDays()
  const timeSlots = generateTimeSlots()

  return (
    <AuthLayout>
      <div className="flex flex-col max-w-5xl bg-gray-50/80 mx-auto w-full min-h-screen ">
        {/* Welcome section */}
        <div className="p-4 bg-gray-50">
          <div className="w-full flex items-center justify-between">
            <div className="w-10 h-10 rounded-full bg-brand flex items-center justify-center my-2">
              <span className="font-medium text-green-700 uppercase">
                {user?.firstName?.[0] || 'U'}
              </span>
            </div>
            <MdSettings className="h-8 w-8 text-gray-700" />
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

        {/* Fixed Header with Date Navigation */}
        <div className="sticky top-0 z-10 ">
          {/* Calendar Navigation */}
          <div className="flex items-center justify-between px-4 py-2  bg-gray-50">
            <button className="p-2 rounded-full hover:bg-gray-100" onClick={goToPreviousWeek}>
              <MdKeyboardArrowLeft className="h-6 w-6" />
            </button>
            <div className="flex items-center">
              <span className="font-medium text-lg">{formatDateHeader(selectedDate)}</span>
              <button className="ml-1">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7 10l5 5 5-5H7z" fill="currentColor" />
                </svg>
              </button>
            </div>
            <button className="p-2 rounded-full hover:bg-gray-100" onClick={goToNextWeek}>
              <MdKeyboardArrowRight className="h-6 w-6" />
            </button>
          </div>

          {/* Calendar Days */}
          <div className="flex justify-between p-4 pb-4 border-b shadow-sm mb-2 bg-white rounded-3xl">
            {weekDays.map((day, index) => (
              <div
                key={index}
                className={`flex flex-col items-center cursor-pointer`}
                onClick={() => setSelectedDate(day.fullDate)}
              >
                <div className="text-xs text-gray-500">{day.day}</div>
                <div
                  className={`flex items-center justify-center w-8 h-8 mt-1 rounded-full ${
                    day.isSelected
                      ? 'bg-purple-500 text-white'
                      : day.isToday
                        ? 'border-2 border-purple-500'
                        : ''
                  }`}
                >
                  {day.date}
                </div>
              </div>
            ))}
          </div>

          {/* Activity Summary - Optional Section 
          <div className="px-4 pb-4">
            <h2 className="text-lg font-semibold mb-2">Activities Remaining</h2>
            <div className="flex justify-between items-center">
              <div className="text-center">
                <div className="text-lg font-bold">{totals.allTime}</div>
                <div className="text-xs text-gray-500">Goal</div>
              </div>

              <div className="flex items-center">
                <div className="text-center mx-2">
                  <div className="text-lg font-bold">{totals.today}</div>
                  <div className="text-xs text-gray-500">Today</div>
                </div>
                <div className="text-2xl">+</div>
              </div>

              <div className="flex items-center">
                <div className="text-center mx-2">
                  <div className="text-lg font-bold">{duration.allTime}</div>
                  <div className="text-xs text-gray-500">Duration</div>
                </div>
              </div>

              <div className="text-center">
                <div className="text-lg font-bold">{totals.allTime - totals.today}</div>
                <div className="text-xs text-gray-500">Remaining</div>
              </div>
            </div>
          </div>*/}
        </div>

        <div className="flex flex-col md:flex-row rounded-2xl  ">
          {/* Time Slots and Activities - Mobile and Desktop */}
          <div className="flex-1 px-4 mx-2 sticky top-0  rounded-2xl bg-white overflow-hidden md:w-1/2 md:border-r">
            {timeSlots.map((timeSlot, index) => {
              // Find activities that match this time slot (simplified example)
              const matchingActivities = activities.data
                .filter((activity) => {
                  const activityDate = new Date(activity.createdAt)
                  const activityHour = activityDate.getHours()
                  const slotHour =
                    Number.parseInt(timeSlot.split(':')[0]) +
                    (timeSlot.includes('PM') && !timeSlot.includes('12') ? 12 : 0)
                  return (
                    activityHour === slotHour &&
                    activityDate.toDateString() === selectedDate.toDateString()
                  )
                })
                .slice(0, 1) // Just take the first one for this example

              const activity = matchingActivities.length > 0 ? matchingActivities[0] : null

              return (
                <div key={index} className="flex items-start py-2  border-b border-gray-100">
                  <div className="w-16 text-xs text-gray-500 pt-2">{timeSlot}</div>

                  {activity ? (
                    <div
                      className={`flex-1 ml-2 p-3 rounded-xl ${getCategoryColor(activity.category)}`}
                    >
                      <div className="font-medium">{activity.details}</div>
                      <div className="text-xs text-gray-500 mt-1">
                        <span className="inline-flex items-center">
                          <MdAccessTime className="h-3 w-3 mr-1" />
                          {formatDate(activity.createdAt)}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 flex justify-end">
                      <Link href="/activity/create">
                        <Button variant="ghost" size="sm" className="rounded-full">
                          <MdAdd className="h-5 w-5 text-gray-400" />
                        </Button>
                      </Link>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Stats and Last Activity - Desktop Only */}
          <div className="hidden md:block md:w-1/2 p-4 sticky top-20 ">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <Card className="border rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4 flex flex-col">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <MdDateRange className="h-5 w-5 text-purple-500" />
                    <span>All Time</span>
                  </div>
                  <div className="text-3xl font-bold">{totals.allTime}</div>
                </CardContent>
              </Card>

              <Card className="border rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4 flex flex-col">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <MdToday className="h-5 w-5 text-green-500" />
                    <span>Today</span>
                  </div>
                  <div className="text-3xl font-bold">{totals.today}</div>
                </CardContent>
              </Card>

              <Card className="border rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4 flex flex-col">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <MdShowChart className="h-5 w-5 text-purple-500" />
                    <span>Avg. per Day (7d)</span>
                  </div>
                  <div className="text-3xl font-bold">{totals.weekAvg}</div>
                </CardContent>
              </Card>

              <Card className="border rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4 flex flex-col">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <MdAccessTime className="h-5 w-5 text-amber-500" />
                    <span>Total Duration (mins)</span>
                  </div>
                  <div className="text-3xl font-bold">{duration.allTime}</div>
                </CardContent>
              </Card>
            </div>

            {/* Last Activity Section */}
            {lastActivity && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <MdHistory className="h-5 w-5 text-purple-500" />
                  Last Activity
                </h2>
                <Card className="border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          {getCategoryIcon(lastActivity.category)}
                          <Badge
                            variant="outline"
                            className={`${getCategoryColor(lastActivity.category)} border-0`}
                          >
                            {lastActivity.category}
                          </Badge>
                        </div>
                        <div className="font-medium text-lg">{lastActivity.details}</div>
                        <div className="text-xs mt-2 text-muted-foreground flex items-center gap-1">
                          <MdAccessTime className="h-4 w-4" />
                          {formatDate(lastActivity.createdAt)}
                        </div>
                      </div>
                      <Link href={`/activity/${lastActivity.id}`}>
                        <Button variant="ghost" size="sm" className="rounded-full h-8 w-8 p-0">
                          <MdArrowForward className="h-5 w-5" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Add Activity Button */}
            <div className="flex justify-center mt-4">
              <Link href="/activity/create">
                <Button className="flex items-center gap-1 rounded-full px-6">
                  <MdAddCircle className="h-5 w-5" />
                  <span>Add Activity</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </AuthLayout>
  )
}
