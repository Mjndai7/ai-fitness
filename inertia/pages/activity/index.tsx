import React from 'react'
import { Head, usePage, Link } from '@inertiajs/react'
import { PageProps } from '@inertiajs/core'
import { Activity } from '~/types/activity'
import { Card, CardContent } from '~/components/ui/card'

import { Button } from '~/components/ui/button'
import AuthLayout from '~/layouts/auth'
import TabNavigation from '~/components/TabNavigation'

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
}

export default function ActivityIndex({ activities, dashboard }: ActivityIndexProps) {
  const { totals, duration, breakdowns, lastActivity } = dashboard
  const currentTab = 'activity' // or derive from URL
  const tabs = [
    { label: 'Detailed Stats', href: '/analytics', isActive: currentTab === 'analytics' },
    { label: 'Activity overview', href: '/activity', isActive: currentTab === 'activity' },
  ]
  return (
    <AuthLayout>
      <TabNavigation tabs={tabs} />

      <div className="max-w-3xl mx-auto p-4 bg-gray-100 shadow-md rounded-lg">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold mb-2 ">Activity overview</h1>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground">All Time</div>
                <div className="text-2xl font-bold">{totals.allTime}</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground">Today</div>
                <div className="text-2xl font-bold">{totals.today}</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground">Avg. per Day (7d)</div>
                <div className="text-2xl font-bold">{totals.weekAvg}</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground">Total Duration (mins)</div>
                <div className="text-2xl font-bold">{duration.allTime}</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/*     <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-4">
              <h3 className="text-lg font-semibold mb-2">By Category</h3>
              <ul>
                {breakdowns.byCategory.map((item, i) => (
                  <li key={i} className="text-sm">
                    {item.category}: {item.total}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <h3 className="text-lg font-semibold mb-2">By Diet</h3>
              <ul>
                {breakdowns.byDiet.map((item, i) => (
                  <li key={i} className="text-sm">
                    {item.name}: {item.total}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <h3 className="text-lg font-semibold mb-2">By Challenge</h3>
              <ul>
                {breakdowns.byChallenge.map((item, i) => (
                  <li key={i} className="text-sm">
                    {item.name}: {item.total}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>*/}

        {lastActivity && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Last Activity</h2>
            <div className="p-4 border rounded-lg shadow-sm">
              <div className="text-sm text-muted-foreground">{lastActivity.category}</div>
              <div className="font-medium">{lastActivity.details}</div>
              <div className="text-xs mt-1 text-gray-500">
                Created at: {new Date(lastActivity.createdAt).toLocaleString()}
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">All Activities</h2>
          <Link href="/activity/create">
            <Button>Add Activity</Button>
          </Link>
        </div>

        <div className="grid gap-2">
          {activities.data.map((activity) => (
            <div
              key={activity.id}
              className="p-4 border rounded shadow-sm hover:shadow-md transition"
            >
              <div className="text-sm text-muted-foreground">{activity.category}</div>
              <div className="font-medium">{activity.details}</div>
              <div className="text-xs text-gray-500 mt-1">
                Created at: {new Date(activity.createdAt).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AuthLayout>
  )
}
