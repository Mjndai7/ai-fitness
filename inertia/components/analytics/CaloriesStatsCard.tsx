import type React from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '~/components/ui/card'
import { MdRestaurant, MdFitnessCenter, MdLocalFireDepartment } from 'react-icons/md'
import type { AnalyticsData } from '~/types/analytics'
import CalorieCircularProgress from './CalorieCircularProgress'

interface CalorieStatsCardProps {
  data: AnalyticsData
  className?: string
}

const CalorieStatsCard: React.FC<CalorieStatsCardProps> = ({ data, className = '' }) => {
  // Calculate progress percentage
  const calculateProgress = () => {
    if (!data) return 0
    const consumed = data.caloriesConsumed
    const target = data.targetCaloricIntake
    if (target === 0) return 0
    return Math.min(Math.round((consumed / target) * 100), 100)
  }

  // Format number with commas
  const formatNumber = (num: number) => {
    return num.toLocaleString('en-US')
  }

  const progress = calculateProgress()

  return (
    <div className={`grid gap-4 md:grid-cols-2 ${className}`}>
      {/* Calorie Target Card with Circular Progress */}
      <Card className="overflow-hidden">
        <CardHeader className="bg-purple-50 pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <span className="bg-purple-100 p-1 rounded-full">
              <MdRestaurant className="h-5 w-5 text-purple-600" />
            </span>
            Calorie Target
          </CardTitle>
          <CardDescription>Your daily calorie goal</CardDescription>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="flex flex-col items-center">
            {/* Circular Progress */}
            <CalorieCircularProgress percentage={progress} className="mb-4" />

            <div className="grid grid-cols-2 gap-4 w-full">
              <div className="text-center">
                <p className="text-sm text-gray-500">Target</p>
                <p className="text-xl font-bold">{formatNumber(data.targetCaloricIntake)} kcal</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-500">Consumed</p>
                <p className="text-xl font-bold">{formatNumber(data.caloriesConsumed)} kcal</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Calorie Balance Card */}
      <Card>
        <CardHeader className="bg-blue-50 pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <span className="bg-blue-100 p-1 rounded-full">
              <MdLocalFireDepartment className="h-5 w-5 text-blue-600" />
            </span>
            Calorie Balance
          </CardTitle>
          <CardDescription>Your calorie intake and expenditure</CardDescription>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Calories Consumed</p>
                <p className="text-lg font-semibold">{formatNumber(data.caloriesConsumed)} kcal</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <MdRestaurant className="h-5 w-5 text-green-600" />
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Calories Burned</p>
                <p className="text-lg font-semibold">{formatNumber(data.caloriesBurnt)} kcal</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                <MdFitnessCenter className="h-5 w-5 text-red-600" />
              </div>
            </div>

            <div className="h-px bg-gray-200 my-2"></div>

            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Net Calories</p>
                <p className="text-lg font-semibold">{formatNumber(data.netCalories)} kcal</p>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Remaining Calories</p>
                <p
                  className={`text-lg font-semibold ${data.remainingCalories < 0 ? 'text-red-500' : 'text-green-500'}`}
                >
                  {formatNumber(data.remainingCalories)} kcal
                </p>
              </div>
              <div
                className={`px-2 py-1 rounded-full text-xs font-medium ${
                  data.remainingCalories < 0
                    ? 'bg-red-100 text-red-700'
                    : 'bg-green-100 text-green-700'
                }`}
              >
                {data.remainingCalories < 0 ? 'Exceeded' : 'Available'}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default CalorieStatsCard
