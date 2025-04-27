import React from 'react'
import { AnalyticsData } from '~/types/analytics'
import FilterForm from '~/components/analytics/FilterForm'
import BreakdownChart from '~/components/analytics/BreakdownChart'
import AnalyticsCard from '~/components/analytics/AnalyticsCard'
import AuthLayout from '~/layouts/auth'
import TabNavigation from '~/components/TabNavigation'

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
  // Add other user properties as needed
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
  return (
    <AuthLayout>
      <div className="p-6 space-y-6">
        <div className=""></div>
        <div className="space-y-2">
          <h1 className="text-2xl lg:text-3xl font-bold">Welcome, {user?.firstName}!</h1>
        </div>
        <TabNavigation tabs={tabs} />

        <h1 className="text-2xl font-bold">Analytics Dashboard</h1>

        {errors?.message && (
          <div className="p-4 bg-red-100 text-red-800 rounded">
            <p>{errors.message}</p>
            {errors.detail && <p className="text-sm">{errors.detail}</p>}
          </div>
        )}

        <FilterForm userId={userId} />

        {analytics && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <AnalyticsCard title="Calories Consumed" value={analytics.caloriesConsumed} />
              <AnalyticsCard title="Calories Burnt" value={analytics.caloriesBurnt} />
              <AnalyticsCard title="Target Intake" value={analytics.targetCaloricIntake} />
              <AnalyticsCard title="Net Calories" value={analytics.netCalories} />
              <AnalyticsCard title="Remaining Calories" value={analytics.remainingCalories} />
            </div>

            <BreakdownChart data={analytics.dailyBreakdown} />
          </div>
        )}
      </div>
    </AuthLayout>
  )
}

export default Dashboard
