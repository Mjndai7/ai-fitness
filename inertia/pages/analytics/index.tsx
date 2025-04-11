import React from 'react';
import { Head } from '@inertiajs/react';
import AuthLayout from '~/layouts/auth';
import { AnalyticsSummary } from '~/components/analytics/AnalyticsSummary';
import DailyBreakdownChart from '~/components/analytics/DailyBreakdownChart';
import type { AnalyticsData } from '~/types/analytics';

interface DashboardProps {
  analytics: AnalyticsData;
}

export default function Dashboard({ analytics }: DashboardProps) {
  return (
    <AuthLayout>
      <Head title="Analytics Dashboard" />
      <div className="container mx-auto p-4">
        {/* Render summary of key analytics data */}
        <AnalyticsSummary
          summary={{
            period: analytics.period,
            startDate: analytics.startDate,
            endDate: analytics.endDate,
            targetCalories: analytics.targetCalories,
            caloriesConsumed: analytics.caloriesConsumed,
            caloriesBurnt: analytics.caloriesBurnt,
            remainingCalories: analytics.remainingCalories,
          }}
        />
        {/* Render daily breakdown chart for calories consumed and burnt */}
        <div className="mt-8">
          <DailyBreakdownChart dailyData={analytics.dailyBreakdown} />
        </div>
      </div>
    </AuthLayout>
  );
}