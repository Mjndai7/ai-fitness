import { Link } from '@inertiajs/react'
import type { PageProps } from '@inertiajs/core'
import type { Activity } from '~/types/activity'
import { Card, CardContent } from '~/components/ui/card'
import { Button } from '~/components/ui/button'
import AuthLayout from '~/layouts/auth'
import TabNavigation from '~/components/TabNavigation'
import {
  MdCalendarMonth,
  MdAddCircle,
  MdAccessTime,
  MdToday,
  MdDateRange,
  MdShowChart,
  MdFitnessCenter,
  MdDirectionsRun,
  MdHistory,
  MdArrowForward,
} from 'react-icons/md'
import { Badge } from '~/components/ui/badge'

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

  return (
    <AuthLayout>
      <div className="flex flex-col p-4 md:p-6 space-y-6 max-w-7xl mx-auto w-full">
        {/* Welcome section */}
        <div className="flex items-center justify-between  rounded-xl ">
          <div className="space-y-1">
            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
              Welcome, {user?.firstName}!
            </h1>
            <p className="text-muted-foreground">Here's your nutrition and activity summary</p>
          </div>
          <div className="hidden md:flex items-center justify-center bg-white dark:bg-gray-800 p-3 rounded-full shadow-sm">
            <MdCalendarMonth className="h-8 w-8 text-blue-500 dark:text-blue-400" />
          </div>
        </div>

        {/* Tab Navigation */}
        <TabNavigation tabs={tabs} />

        <div className="bg-white dark:bg-gray-900 shadow-md rounded-xl overflow-hidden">
          {/* Header */}
          <div className="px-6 pb-6">
            <div className="flex justify-between items-center my-4">
              <div>
                <h2 className="text-xl font-semibold flex items-center gap-2">Activity Overview</h2>
                <p className="text-gray-600 text-sm mt-1">
                  Track and manage all your activities in one place.
                </p>
              </div>

              <Link href="/activity/create">
                <Button className="flex items-center gap-1">
                  <MdAddCircle className="h-5 w-5" />
                  <span>Add Activity</span>
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4 flex flex-col items-center md:items-start">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <MdDateRange className="h-5 w-5 text-blue-500" />
                    <span>All Time</span>
                  </div>
                  <div className="text-3xl font-bold">{totals.allTime}</div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4 flex flex-col items-center md:items-start">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <MdToday className="h-5 w-5 text-green-500" />
                    <span>Today</span>
                  </div>
                  <div className="text-3xl font-bold">{totals.today}</div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4 flex flex-col items-center md:items-start">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <MdShowChart className="h-5 w-5 text-purple-500" />
                    <span>Avg. per Day (7d)</span>
                  </div>
                  <div className="text-3xl font-bold">{totals.weekAvg}</div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4 flex flex-col items-center md:items-start">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <MdAccessTime className="h-5 w-5 text-amber-500" />
                    <span>Total Duration (mins)</span>
                  </div>
                  <div className="text-3xl font-bold">{duration.allTime}</div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Last Activity Section */}
          {lastActivity && (
            <div className="px-6 pb-6">
              <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                <MdHistory className="h-5 w-5 text-blue-500" />
                Last Activity
              </h2>
              <Card className="border border-blue-100 dark:border-blue-900 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        {getCategoryIcon(lastActivity.category)}
                        <Badge
                          variant="outline"
                          className="bg-blue-50 dark:bg-blue-900 text-blue-700 dark:text-blue-300"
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

          {/* Activities List */}
          <div className="px-6 pb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <MdDirectionsRun className="h-5 w-5 text-blue-500" />
                All Activities
              </h2>
            </div>

            <div className="grid gap-3">
              {activities.data.length > 0 ? (
                activities.data.map((activity) => (
                  <Card
                    key={activity.id}
                    className="border-none shadow-sm hover:shadow-md transition-all hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            {getCategoryIcon(activity.category)}
                            <Badge variant="outline" className="bg-gray-50 dark:bg-gray-800">
                              {activity.category}
                            </Badge>
                          </div>
                          <div className="font-medium">{activity.details}</div>
                          <div className="text-xs mt-2 text-muted-foreground flex items-center gap-1">
                            <MdAccessTime className="h-4 w-4" />
                            {formatDate(activity.createdAt)}
                          </div>
                        </div>
                        <Link href={`/activity/${activity.id}`}>
                          <Button variant="ghost" size="sm" className="rounded-full h-8 w-8 p-0">
                            <MdArrowForward className="h-5 w-5" />
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <MdDirectionsRun className="h-12 w-12 mx-auto mb-2 opacity-30" />
                  <p>No activities found. Start by adding your first activity!</p>
                </div>
              )}
            </div>

            {/* Pagination */}
            {activities.meta.last_page > 1 && (
              <div className="flex justify-center mt-6">
                <div className="flex gap-1">
                  {Array.from({ length: activities.meta.last_page }, (_, i) => (
                    <Link
                      key={i}
                      href={`/activity?page=${i + 1}`}
                      className={`h-8 w-8 flex items-center justify-center rounded-md ${
                        activities.meta.current_page === i + 1
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}
                    >
                      {i + 1}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AuthLayout>
  )
}
