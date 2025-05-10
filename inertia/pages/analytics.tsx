'use client'

import type React from 'react'
import {
  MdCalendarMonth,
  MdLocalFireDepartment,
  MdRestaurant,
  MdShowChart,
  MdAdd,
  MdOutlineTimeline,
  MdTrendingUp,
  MdTrendingDown,
  MdOutlineTrackChanges,
  MdWarning,
} from 'react-icons/md'
import type { AnalyticsData } from '~/types/analytics'
import FilterForm from '~/components/analytics/FilterForm'
import AuthLayout from '~/layouts/auth'
import TabNavigation from '~/components/TabNavigation'
import { cn } from '~/lib/utils'
import BreakdownChart from '~/components/BreakdownChart'

interface DashboardProps {
  analytics?: AnalyticsData
  userId: number
  errors?: {
    message?: string
    detail?: string
    flash?: string
  }
}

interface User {
  firstName: string
}

interface WelcomeProps {
  user: User
}

const Dashboard: React.FC<DashboardProps & WelcomeProps> = ({
  analytics,
  errors,
  userId,
  user,
}) => {
  const currentTab = 'analytics'
  const tabs = [
    { label: 'Detailed Stats', href: '/analytics', isActive: currentTab === 'analytics' },
    { label: 'Activity overview', href: '/activity', isActive: currentTab === 'activity' },
  ]

  const formatNumber = (num: number) => {
    return num.toLocaleString('en-US')
  }

  return (
    <AuthLayout>
      <div className="flex flex-col p-4 md:p-6 space-y-6 max-w-7xl mx-auto w-full">
        {/* Welcome Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">
              Welcome, {user?.firstName}!
            </h1>
            <p className="text-muted-foreground">Here's your nutrition and activity summary</p>
          </div>
          <div className="hidden md:flex">
            <MdCalendarMonth className="h-8 w-8 text-muted-foreground" />
          </div>
        </div>

        {/* Navigation Tabs */}
        <TabNavigation tabs={tabs} />

        {/* Error Display */}
        {errors?.message && (
          <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg max-w-2xl mx-auto">
            <div className="flex items-center gap-2">
              <div className="rounded-full bg-red-100 p-1">
                <MdWarning className="h-4 w-4 text-red-500" />
              </div>
              <p className="font-medium">{errors.message}</p>
            </div>
            {errors.detail && <p className="text-sm mt-2 text-red-700">{errors.detail}</p>}
          </div>
        )}

        {/* Filters */}
        <div className="bg-card rounded-lg border shadow-sm p-4">
          <h2 className="text-lg font-semibold mb-3">Filter Analytics</h2>
          <FilterForm userId={userId} />
        </div>

        {/* Analytics Summary + Chart */}
        {analytics && (
          <div className="space-y-6">
            {/* Cards Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
              <AnalyticsCard
                title="Calories Consumed"
                value={analytics.caloriesConsumed}
                icon={<MdRestaurant />}
                description="Total calories from food"
                trend={
                  analytics.caloriesConsumed > analytics.targetCaloricIntake ? 'up' : 'neutral'
                }
              />
              <AnalyticsCard
                title="Calories Burnt"
                value={analytics.caloriesBurnt}
                icon={<MdLocalFireDepartment />}
                description="From your activities"
                trend="up"
              />
              <AnalyticsCard
                title="Target Intake"
                value={analytics.targetCaloricIntake}
                icon={<MdOutlineTrackChanges />}
                description="Your daily goal"
                trend="neutral"
              />
              <AnalyticsCard
                title="Net Calories"
                value={analytics.netCalories}
                icon={<MdShowChart />}
                description="Consumed - Burnt"
                trend={analytics.netCalories > 0 ? 'up' : 'down'}
              />
              <AnalyticsCard
                title="Remaining"
                value={analytics.remainingCalories}
                icon={<MdAdd />}
                description="Available for today"
                trend={analytics.remainingCalories > 0 ? 'positive' : 'negative'}
              />
            </div>

            {/* Daily Breakdown Chart */}
            <div className="bg-card rounded-lg border shadow-sm p-4">
              <div className="flex items-center gap-2 mb-4">
                <MdOutlineTimeline className="h-5 w-5 text-primary" />
                <h2 className="text-lg font-semibold">Daily Breakdown</h2>
              </div>
              <BreakdownChart data={analytics.dailyBreakdown} />
            </div>
          </div>
        )}
      </div>
    </AuthLayout>
  )
}

interface AnalyticsCardProps {
  title: string
  value: number
  icon?: React.ReactNode
  description?: string
  trend?: 'up' | 'down' | 'neutral' | 'positive' | 'negative'
}

const AnalyticsCard: React.FC<AnalyticsCardProps> = ({
  title,
  value,
  icon,
  description,
  trend = 'neutral',
}) => {
  const formatNumber = (num: number) => {
    return num.toLocaleString('en-US')
  }

  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
      case 'positive':
        return <MdTrendingUp className="h-4 w-4 text-emerald-500" />
      case 'down':
      case 'negative':
        return <MdTrendingDown className="h-4 w-4 text-rose-500" />
      default:
        return null
    }
  }

  const getValueClass = () => {
    switch (trend) {
      case 'up':
      case 'positive':
        return 'text-emerald-600'
      case 'down':
      case 'negative':
        return 'text-rose-600'
      default:
        return 'text-foreground'
    }
  }

  return (
    <div className="flex flex-col bg-card rounded-lg border shadow-sm p-4 transition-all hover:shadow-md">
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary">
          {icon}
        </div>
      </div>
      <div className="flex items-baseline gap-1">
        <span className={cn('text-2xl font-bold', getValueClass())}>{formatNumber(value)}</span>
        {getTrendIcon()}
      </div>
      {description && <p className="text-xs text-muted-foreground mt-1">{description}</p>}
    </div>
  )
}

export default Dashboard
