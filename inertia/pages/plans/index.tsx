import { Inertia } from '@inertiajs/inertia'
import { usePage, Link } from '@inertiajs/react'
import { useState } from 'react'
import AuthLayout from '~/layouts/auth'

const PlanSkeleton = () => (
  <div className="plan-item animate-pulse space-y-3 border p-4 rounded-md">
    <div className="h-6 bg-gray-300 rounded w-1/3" />
    <div className="h-4 bg-gray-300 rounded w-1/4" />
    <div className="h-4 bg-gray-300 rounded w-1/6" />
    <div className="h-16 bg-gray-300 rounded" />
    <div className="flex space-x-2 mt-2">
      <div className="h-8 w-20 bg-gray-300 rounded" />
      <div className="h-8 w-20 bg-gray-300 rounded" />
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
      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Your Plans</h1>

        <div className="mb-4">
          <Link href="/plans/create" className="btn btn-primary">
            Create New Plan
          </Link>
        </div>

        <div className="plan-list space-y-4">
          {loading ? (
            [...Array(3)].map((_, idx) => <PlanSkeleton key={idx} />)
          ) : plans && plans.data.length > 0 ? (
            plans.data.map((plan: any) => (
              <div key={plan.id} className="plan-item border p-4 rounded-md shadow-sm bg-white">
                <h2 className="font-semibold text-lg">{plan.name}</h2>
                <p className="font-medium text-md">
                  {plan.details.length > 100 ? plan.details.slice(0, 100) + '...' : plan.details}
                </p>
                <div className="flex gap-2 text-sm">
                  <p>Type: {plan.type}</p>
                  <p>Duration: {plan.duration} days</p>
                </div>

                <div className="flex space-x-2 mt-2">
                  <Link href={`/plans/${plan.id}`} className="btn btn-info">
                    View
                  </Link>
                  <Link href={`/plans/${plan.id}/edit`} className="btn btn-warning">
                    Edit
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <p>No plans found.</p>
          )}
        </div>

        {plans && (
          <div className="pagination mt-6 flex items-center gap-4">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="btn"
            >
              Previous
            </button>
            <span>Page {currentPage}</span>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage >= plans.meta.last_page}
              className="btn"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </AuthLayout>
  )
}

export default PlansIndex
