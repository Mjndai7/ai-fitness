'use client'

import type React from 'react'
import { useState } from 'react'
import type { ExerciseLog } from '~/types/exercise_logs'
import { deleteExerciseLog } from './helper'
import AuthLayout from '~/layouts/auth'
import { Button } from '~/components/ui/button'
import { Input } from '~/components/ui/input'
import {
  MdCalendarToday as CalendarIcon,
  MdDirectionsRun as RunIcon,
  MdTimer as TimerIcon,
  MdLocalFireDepartment as FireIcon,
  MdChevronLeft as ChevronLeftIcon,
  MdChevronRight as ChevronRightIcon,
  MdVisibility as EyeIcon,
  MdDelete as DeleteIcon,
} from 'react-icons/md'

interface Props {
  exerciseLogs: {
    data: ExerciseLog[]
    meta: {
      current_page: number
      last_page: number
      total: number
      per_page: number
    }
    links: {
      first: string | null
      last: string | null
      next: string | null
      prev: string | null
    }
  }
}

const Index: React.FC<Props> = ({ exerciseLogs }) => {
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  const filteredLogs = exerciseLogs.data.filter((log) => {
    const logDate = new Date(log.date)
    const start = startDate ? new Date(startDate) : null
    const end = endDate ? new Date(endDate) : null

    return (!start || logDate >= start) && (!end || logDate <= end)
  })

  // Format date to be more readable
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <AuthLayout>
      <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4 border-b">
          <div>
            <h1 className="text-2xl font-semibold flex items-center gap-2">
              <RunIcon className="h-6 w-6 text-green-500" />
              Exercise Logs
            </h1>
            <p className="text-sm text-gray-500 mt-1">Track your fitness journey</p>
          </div>
          <Button
            asChild
            className="bg-gray-800 hover:bg-gray-900 text-white self-start md:self-auto rounded-full"
          >
            <a href="/exercise-logs/create" className="no-underline">
              <span className="mr-2">+</span>
              Add Exercise
            </a>
          </Button>
        </div>

        {/* Date Filters */}
        <div className="flex col gap-2 bg-white p-2 ">
          <div className="w-fit">
            <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
            <div className="relative">
              <Input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="pl-10 border-gray-200 rounded-full"
              />
            </div>
          </div>
          <div className="w-fit">
            <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
            <div className="relative">
              <Input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="pl-10 border-gray-200 rounded-full"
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

        {/* Exercise Logs */}
        {filteredLogs.length > 0 ? (
          <div className="space-y-3">
            {filteredLogs.map((log) => (
              <div
                key={log.id}
                className="bg-white rounded-xl border border-gray-100 p-3 hover:shadow-sm transition-shadow"
              >
                <div className="flex col gap-4 sm:items-center">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center mb-1">
                      <CalendarIcon className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-500">{formatDate(log.date)}</span>
                    </div>
                    <h3 className="text-base font-medium text-gray-900">{log.name}</h3>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
                      <div className="flex items-center text-sm text-gray-500">
                        <TimerIcon className="h-4 w-4 mr-1" />
                        {log.durationMinutes} min
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <FireIcon className="h-4 w-4 mr-1 text-orange-400" />
                        {log.caloriesBurnt} calories
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start ">
                    <a
                      href={`/exercise-logs/${log.id}`}
                      className="text-gray-500 hover:text-gray-800"
                    >
                      <EyeIcon className="h-4 w-4 mx-2" />
                      <span className="hidden sr-only sm:not-sr-only">View</span>
                    </a>

                    <DeleteIcon className="h-4 w-4 text-red mx-1" />
                    <span className="hidden r-only sm:not-sr-only">Delete</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-100 p-6 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 mb-4">
              <RunIcon className="h-6 w-6 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No exercise logs found</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-4">
              No logs found for the selected date range. Try adjusting your filters or add a new
              exercise log.
            </p>
            <Button asChild className="bg-gray-800 hover:bg-gray-900 text-white rounded-full">
              <a href="/exercise-logs/create" className="no-underline ">
                <span className="mr-2">+</span>
                Add Exercise
              </a>
            </Button>
          </div>
        )}

        {/* Pagination */}
        {exerciseLogs.meta.last_page > 1 && (
          <div className="flex justify-center items-center gap-2 pt-4">
            <Button
              variant="outline"
              size="sm"
              disabled={!exerciseLogs.links.prev}
              className="rounded-full border-gray-200"
              asChild
            >
              <a href={exerciseLogs.links.prev || '#'}>
                <ChevronLeftIcon className="h-5 w-5" />
              </a>
            </Button>

            <div className="flex items-center gap-1">
              {Array.from({ length: exerciseLogs.meta.last_page }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={exerciseLogs.meta.current_page === page ? 'default' : 'outline'}
                  size="sm"
                  className={`rounded-full min-w-[2.5rem] ${
                    exerciseLogs.meta.current_page === page
                      ? 'bg-black hover:bg-gray-800 text-white'
                      : 'border-gray-200'
                  }`}
                  asChild
                >
                  <a href={`/exercise-logs?page=${page}`}>{page}</a>
                </Button>
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              disabled={!exerciseLogs.links.next}
              className="rounded-full border-gray-200"
              asChild
            >
              <a href={exerciseLogs.links.next || '#'}>
                <ChevronRightIcon className="h-5 w-5" />
              </a>
            </Button>

            <span className="text-sm text-gray-500 ml-2">
              Page {exerciseLogs.meta.current_page} of {exerciseLogs.meta.last_page}
            </span>
          </div>
        )}
      </div>
    </AuthLayout>
  )
}

export default Index
