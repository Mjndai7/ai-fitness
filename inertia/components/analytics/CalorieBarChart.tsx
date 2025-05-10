'use client'
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'
import { Bar, BarChart } from '~/components/ui/chart'
import { useTheme } from 'next-themes'
import type { AnalyticsData } from '~/types/analytics'

interface CalorieBarChartProps {
  data: AnalyticsData
  className?: string
}

export default function CalorieBarChart({ data, className = '' }: CalorieBarChartProps) {
  const { theme } = useTheme()
  const isDarkTheme = theme === 'dark'

  // Format date string for display
  const formatDateLabel = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
  }

  // Process data for chart
  const chartData = data.dailyBreakdown.map((day) => ({
    name: formatDateLabel(day.date),
    consumed: day.caloriesConsumed,
    burned: day.caloriesBurnt,
    net: day.caloriesConsumed - day.caloriesBurnt,
  }))

  const colors = {
    consumed: isDarkTheme ? '#a855f7' : '#a855f7', // purple-500
    burned: isDarkTheme ? '#ef4444' : '#ef4444', // red-500
    grid: isDarkTheme ? '#1f2937' : '#f3f4f6', // gray-800 : gray-100
    text: isDarkTheme ? '#e5e7eb' : '#374151', // gray-200 : gray-700
  }

  const getMaxValue = () => {
    const values = chartData.flatMap((item) => [item.consumed, item.burned])
    const max = Math.max(...values)
    // Round up to the nearest 100 or 500 depending on the value
    return max <= 1000 ? Math.ceil(max / 100) * 100 : Math.ceil(max / 500) * 500
  }

  return (
    <Card className={`shadow-md ${className}`}>
      <CardHeader className="bg-gray-50 border-b dark:bg-gray-800">
        <CardTitle className="text-lg">Calorie Tracking</CardTitle>
      </CardHeader>
      <CardContent className="pt-6 pb-2">
        <div className="h-[300px] w-full">
          {chartData.length > 0 ? (
            <BarChart
              data={chartData}
              yAxisWidth={55}
              showAnimation
              showLegend
              showTooltip
              showXAxis
              showYAxis
            >
              <Bar
                name="Calories Consumed"
                dataKey="consumed"
                fill={colors.consumed}
                radius={[4, 4, 0, 0]}
              />
              <Bar
                name="Calories Burned"
                dataKey="burned"
                fill={colors.burned}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <p className="text-muted-foreground">No data available for selected period</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
