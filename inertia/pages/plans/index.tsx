'use client'

import { Inertia } from '@inertiajs/inertia'
import { usePage, Link } from '@inertiajs/react'
import { useState } from 'react'
import AuthLayout from '~/layouts/auth'
import { Button } from '~/components/ui/button'
import {
  MdTimer as TimerIcon,
  MdCategory as CategoryIcon,
  MdChevronLeft as ChevronLeftIcon,
  MdChevronRight as ChevronRightIcon,
  MdVisibility as EyeIcon,
  MdEdit as EditIcon,
  MdPlaylistAdd as PlanIcon,
  MdDelete,
} from 'react-icons/md'

const PlanSkeleton = () => (
  <div className="bg-white rounded-xl border border-gray-100 p-4 animate-pulse space-y-3">
    <div className="flex items-center gap-2 mb-1">
      <div className="h-4 w-4 bg-gray-200 rounded-full" />
      <div className="h-4 bg-gray-200 rounded w-1/4" />
    </div>
    <div className="h-5 bg-gray-200 rounded w-2/3" />
    <div className="h-4 bg-gray-200 rounded w-full" />
    <div className="flex gap-4 mt-2">
      <div className="h-4 w-16 bg-gray-200 rounded" />
      <div className="h-4 w-24 bg-gray-200 rounded" />
    </div>
    <div className="flex gap-2 mt-3">
      <div className="h-8 w-16 bg-gray-200 rounded-full" />
      <div className="h-8 w-16 bg-gray-200 rounded-full" />
    </div>
  </div>
)

const PlansIndex = () => {
  const { plans } = usePage().props as {
    plans?: {
      data: any[]
      meta: { current_page: number; last_page: number }
    }
  }
  const [currentPage, setCurrentPage] = useState(plans?.meta.current_page || 1)
  const [loading, setLoading] = useState(false)

  const handlePageChange = (page: number) => {
    if (!plans) return
    if (page < 1 || page > plans.meta.last_page) return
    setLoading(true)
    setCurrentPage(page)
    Inertia.get(
      `/plans?page=${page}`,
      {},
      { preserveState: true, onFinish: () => setLoading(false) }
    )
  }

  return (
    <AuthLayout>
      <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6 bg-gray-50 h-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4 border-b">
          <div>
            <h1 className="text-2xl font-semibold flex items-center gap-2">
              <PlanIcon className="h-6 w-6 text-green-500" />
              Your Plans
            </h1>
            <p className="text-sm text-gray-500 mt-1">Manage your fitness and nutrition plans</p>
          </div>
          <Button
            asChild
            className="bg-gray-800 hover:bg-gray-900 text-white self-start md:self-auto rounded-full"
          >
            <Link href="/plans/create" className="no-underline">
              <span className="mr-2">+</span>
              Create New Plan
            </Link>
          </Button>
        </div>

        {/* Section Header */}
        <div className="flex items-center gap-4 py-2">
          <div className="h-px bg-gray-200 flex-grow"></div>
          <h2 className="text-gray-600 font-medium tracking-wider text-sm uppercase">All Plans</h2>
          <div className="h-px bg-gray-200 flex-grow"></div>
        </div>

        {/* Plans List */}
        <div className="space-y-3">
          {loading ? (
            [...Array(3)].map((_, idx) => <PlanSkeleton key={idx} />)
          ) : plans && plans.data.length > 0 ? (
            plans.data.map((plan: any) => (
              <div
                key={plan.id}
                className="bg-white rounded-xl border border-gray-100 p-3 hover:shadow-sm transition-shadow"
              >
                <div className="">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-medium text-gray-900">{plan.name}</h3>
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/plans/${plan.id}`}
                        className="text-gray-500 hover:text-gray-800"
                      >
                        <EyeIcon className="h-5 w-5" />
                      </Link>
                      <div className="flex gap-2 px-1">
                        <Link href={`/plans/${plan.id}/edit`} className="flex items-center gap-1">
                          <EditIcon className="h-4 w-4 text-gray-500" />
                        </Link>
                      </div>
                      <button className="text-red-500 hover:text-red-700">
                        <MdDelete className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-gray-600 text-md">
                    {plan.details.length > 100 ? plan.details.slice(0, 100) + '...' : plan.details}
                  </p>
                  <div className="flex flex-wrap gap-x-4 ">
                    <div className="flex items-center text-sm text-gray-500">
                      <CategoryIcon className="h-4 w-4 mr-1" />
                      Type: {plan.type}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <TimerIcon className="h-4 w-4 mr-1" />
                      Duration: {plan.duration} days
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white rounded-xl border border-gray-100 p-6 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 mb-4">
                <PlanIcon className="h-6 w-6 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No plans found</h3>
              <p className="text-gray-500 max-w-md mx-auto mb-4">
                You haven't created any plans yet. Create your first plan to get started.
              </p>
              <Button asChild className="bg-gray-800 hover:bg-gray-900 text-white rounded-full">
                <Link href="/plans/create" className="no-underline">
                  <span className="mr-2">+</span>
                  Create New Plan
                </Link>
              </Button>
            </div>
          )}
        </div>

        {/* Pagination */}
        {plans && plans.meta.last_page > 1 && (
          <div className="flex justify-center items-center gap-2 pt-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="rounded-full border-gray-200"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </Button>

            <div className="flex items-center gap-1">
              {Array.from({ length: plans.meta.last_page }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handlePageChange(page)}
                  className={`rounded-full min-w-[2.5rem] ${
                    currentPage === page
                      ? 'bg-black hover:bg-gray-800 text-white'
                      : 'border-gray-200'
                  }`}
                >
                  {page}
                </Button>
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage >= plans.meta.last_page}
              className="rounded-full border-gray-200"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </Button>

            <span className="text-sm text-gray-500 ml-2">
              Page {currentPage} of {plans.meta.last_page}
            </span>
          </div>
        )}
      </div>
    </AuthLayout>
  )
}

export default PlansIndex
