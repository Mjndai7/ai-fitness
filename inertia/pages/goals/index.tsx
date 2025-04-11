import AuthLayout from '~/layouts/auth'
import { Link, usePage } from '@inertiajs/react'
import {
  Target,
  PlusCircle,
  Calendar,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  Trophy,
} from 'lucide-react'

interface PageProps {
  goals: {
    data: any[]
  }
  flash: {
    message: string
  }
  user: any
}

export default function Index() {
  const { goals = { data: [] }, flash, user } = usePage<PageProps>().props

  return (
    <AuthLayout>
      <div className="container mx-auto px-4 py-8 space-y-6 max-w-4xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl lg:text-3xl font-semibold tracking-wider flex items-center gap-2">
              <Trophy className="h-6 w-6 text-amber-500" />
              Achieve your Best
            </h1>
            <p className="text-gray-600">Stay on target with a weekly goal</p>
          </div>

          <Link
            href={`/goals/create`}
            className="bg-blue-600 text-white px-4 py-3 rounded-md hover:bg-blue-700 transition tracking-wider flex items-center gap-2 shadow-sm"
          >
            <PlusCircle className="h-5 w-5" />
            Create a Goal
          </Link>
        </div>

        {flash?.message && (
          <div className="bg-green-100 text-green-700 px-4 py-3 rounded-md shadow-sm flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5" />
            {flash.message}
          </div>
        )}

        <div className="flex items-center gap-4 py-2">
          <div className="h-px bg-gray-200 flex-grow"></div>
          <h2 className="text-gray-600 font-medium tracking-wider text-sm uppercase">
            Active Goals
          </h2>
          <div className="h-px bg-gray-200 flex-grow"></div>
        </div>

        <div className="space-y-4">
          {goals?.data?.length > 0 ? (
            goals.data.map((goal) => (
              <div
                key={goal.id}
                className="border border-gray-200 p-5 rounded-lg shadow-sm hover:shadow-md transition-shadow bg-white"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-2">
                    <h2 className="text-lg font-semibold flex items-center gap-2">
                      <Target className="h-5 w-5 text-blue-600" />
                      {goal.category}
                    </h2>
                    <p className="text-sm text-gray-600 flex flex-wrap gap-x-6 gap-y-1">
                      <span className="flex items-center gap-1">
                        <CheckCircle2 className="h-4 w-4 text-gray-500" />
                        Focus: {goal.primaryFocus}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4 text-gray-500" />
                        Timeframe: {goal.timeframeDays} days
                      </span>
                    </p>
                  </div>
                  <Link
                    href={`/goals/show`}
                    className="text-blue-600 font-medium flex items-center gap-1 hover:underline group self-start sm:self-center"
                  >
                    View Details
                    <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-300">
              <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">You haven't added any goals yet.</p>
              <p className="text-gray-400 text-sm mt-1">
                Create your first goal to get started on your journey.
              </p>
            </div>
          )}
        </div>
      </div>
    </AuthLayout>
  )
}
