'use client'

import { usePage, Link } from '@inertiajs/react'
import AuthLayout from '~/layouts/auth'
import {
  MdCalendarToday as CalendarIcon,
  MdRestaurant as FoodIcon,
  MdLocalFireDepartment as FireIcon,
  MdChevronLeft as ChevronLeftIcon,
  MdChevronRight as ChevronRightIcon,
  MdVisibility as EyeIcon,
  MdAssessment as AssessmentIcon,
  MdCompareArrows as CompareIcon,
  MdMenuBook as MenuIcon,
} from 'react-icons/md'
import { useState } from 'react'
import { Button } from '~/components/ui/button'
import { Input } from '~/components/ui/input'
import { Card, CardContent } from '~/components/ui/card'

const Index = () => {
  const { mealLogs, meta } = usePage().props as any
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  // Format date to be more readable
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <AuthLayout>
      <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6 bg-gray-50 h-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4 border-b">
          <div>
            <h1 className="text-2xl font-semibold flex items-center gap-2">
              <FoodIcon className="h-6 w-6 text-green-500" />
              Meal Logs
            </h1>
            <p className="text-sm text-gray-500 mt-1">Track your nutrition journey</p>
          </div>
          <Button
            asChild
            className="bg-gray-800 hover:bg-gray-900 text-white self-start md:self-auto rounded-full"
          >
            <Link href="/meal-logs/create" className="no-underline">
              <span className="mr-2">+</span>
              Add Meal
            </Link>
          </Button>
        </div>

        {/* Quick Access Cards */}
        <div className="grid grid-cols-1 ">
          <Card className="border-gray-100 hover:shadow-sm transition-shadow">
            <CardContent className="p-2">
              <Link href="/meal-logs/nutrition-facts" className="no-underline">
                <div className="flex items-center gap-3">
                  <div className="bg-brand/30 p-2 rounded-full">
                    <AssessmentIcon className="h-5 w-5 text-brand" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Nutrition Facts</h3>
                    <p className="text-sm text-gray-500">View detailed nutrition data</p>
                  </div>
                </div>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Date Filters */}
        <div className="flex col gap-2 p-2">
          <div className="w-fit ">
            <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
            <div className="relative">
              <Input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="pl-10 border-gray-200 rounded-full bg-white"
              />
            </div>
          </div>
          <div className="w-fit ">
            <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
            <div className="relative">
              <Input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="pl-10 border-gray-200 rounded-full bg-white"
              />
            </div>
          </div>
        </div>

        {/* Section Header */}
        <div className="flex items-center gap-4 py-2">
          <div className="h-px bg-gray-200 flex-grow"></div>
          <h2 className="text-gray-600 font-medium tracking-wider text-sm uppercase">Your logs</h2>
          <div className="h-px bg-gray-200 flex-grow"></div>
        </div>

        {/* Meal Logs */}
        {mealLogs.data.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-100 p-6 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 mb-4">
              <FoodIcon className="h-6 w-6 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No meal logs found</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-4">
              No logs found for the selected date range. Try adjusting your filters or add a new
              meal log.
            </p>
            <Button asChild className="bg-gray-800 hover:bg-gray-900 text-white rounded-full">
              <Link href="/meal-logs/create" className="no-underline">
                <span className="mr-2">+</span>
                Add Meal
              </Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {mealLogs.data.map((log) => (
              <div
                key={log.id}
                className="bg-white rounded-xl border border-gray-100 p-3 hover:shadow-sm transition-shadow"
              >
                <div className="flex col gap-4 sm:items-center">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-medium text-gray-900">{log.foodName}</h3>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
                      <div className="flex items-center text-sm text-gray-500">
                        <FireIcon className="h-4 w-4 mr-1 text-orange-400" />
                        {log.calories} calories
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Link
                      href={`/meal-logs/${log.id}`}
                      className="text-gray-500 hover:text-gray-800 flex items-center gap-1"
                    >
                      <EyeIcon className="h-4 w-4" />
                      <span className="hidden sm:inline">View</span>
                    </Link>
                    <div className="flex items-center gap-1">
                      <Link
                        href={`/meal-logs/meal-plan/${log.id}`}
                        className="text-gray-500 hover:text-gray-800 flex items-center gap-1 ml-2"
                      >
                        <MenuIcon className="h-4 w-4" />
                        <span className="hidden sm:inline">Plan</span>
                      </Link>
                      <Link
                        href={`/meal-logs/compare/${log.id}`}
                        className="text-gray-500 hover:text-gray-800 flex items-center gap-1 ml-2"
                      >
                        <CompareIcon className="h-4 w-4" />
                        <span className="hidden sm:inline">Compare</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {meta?.links && meta.links.length > 3 && (
          <div className="flex justify-center items-center gap-2 pt-4">
            {meta.links.map((link, i) => {
              // Previous button
              if (link.label === '&laquo; Previous') {
                return link.url ? (
                  <Button
                    key={i}
                    variant="outline"
                    size="sm"
                    className="rounded-full border-gray-200"
                    asChild
                  >
                    <Link href={link.url}>
                      <ChevronLeftIcon className="h-5 w-5" />
                    </Link>
                  </Button>
                ) : (
                  <Button
                    key={i}
                    variant="outline"
                    size="sm"
                    disabled
                    className="rounded-full border-gray-200"
                  >
                    <ChevronLeftIcon className="h-5 w-5" />
                  </Button>
                )
              }

              // Next button
              if (link.label === 'Next &raquo;') {
                return link.url ? (
                  <Button
                    key={i}
                    variant="outline"
                    size="sm"
                    className="rounded-full border-gray-200"
                    asChild
                  >
                    <Link href={link.url}>
                      <ChevronRightIcon className="h-5 w-5" />
                    </Link>
                  </Button>
                ) : (
                  <Button
                    key={i}
                    variant="outline"
                    size="sm"
                    disabled
                    className="rounded-full border-gray-200"
                  >
                    <ChevronRightIcon className="h-5 w-5" />
                  </Button>
                )
              }

              // Regular page numbers
              if (!isNaN(Number.parseInt(link.label)) || link.label === '...') {
                return link.url ? (
                  <Button
                    key={i}
                    variant={link.active ? 'default' : 'outline'}
                    size="sm"
                    className={`rounded-full min-w-[2.5rem] ${
                      link.active ? 'bg-black hover:bg-gray-800 text-white' : 'border-gray-200'
                    }`}
                    asChild
                  >
                    <Link href={link.url} dangerouslySetInnerHTML={{ __html: link.label }} />
                  </Button>
                ) : (
                  <Button
                    key={i}
                    variant="outline"
                    size="sm"
                    disabled
                    className="rounded-full border-gray-200"
                    dangerouslySetInnerHTML={{ __html: link.label }}
                  />
                )
              }

              return null
            })}
          </div>
        )}
      </div>
    </AuthLayout>
  )
}

export default Index
