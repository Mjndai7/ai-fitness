'use client'

import { useState } from 'react'
import AuthLayout from '~/layouts/auth'
import { Link, usePage, router } from '@inertiajs/react'
import {
  MdAdd as PlusIcon,
  MdCheckCircle as CheckCircleIcon,
  MdInfo as AlertIcon,
  MdEmojiEvents as TrophyIcon,
  MdSearch as SearchIcon,
  MdFilterList as FilterIcon,
  MdMoreVert as MoreVertIcon,
  MdVisibility as EyeIcon,
  MdEdit as EditIcon,
  MdDelete as DeleteIcon,
  MdChevronLeft as ChevronLeftIcon,
  MdChevronRight as ChevronRightIcon,
  MdViewList as ListView,
  MdGridView as GridView,
  MdCalendarToday as CalendarIcon,
  MdAccessTime as TimeIcon,
  MdFlag as FlagIcon,
} from 'react-icons/md'
import { Button } from '~/components/ui/button'
import { Input } from '~/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '~/components/ui/select'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '~/components/ui/dropdown-menu'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '~/components/ui/alert-dialog'

interface PageProps {
  goals: {
    data: any[]
    meta?: {
      current_page: number
      last_page: number
      per_page: number
      total: number
    }
  }
  flash: {
    message: string
    status?: string
  }
  user: any
}

export default function Index() {
  const {
    goals = { data: [], meta: { current_page: 1, last_page: 1, per_page: 10, total: 0 } },
    flash,
    user,
  } = usePage<PageProps>().props

  const [searchTerm, setSearchTerm] = useState('')
  const [filterBy, setFilterBy] = useState('all')
  const [sortBy, setSortBy] = useState('date')
  const [currentPage, setCurrentPage] = useState(goals.meta?.current_page || 1)
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('grid') // Default to grid view
  const totalPages = goals.meta?.last_page || 1

  // Delete confirmation dialog state
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [goalToDelete, setGoalToDelete] = useState<any | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  // Add mock progress data and status to goals
  const enhancedGoals = goals.data.map((goal) => {
    // Mock progress calculation - in a real app, this would come from the backend
    const progress = Math.floor(Math.random() * 100)

    // Determine status based on progress
    let status = 'in-progress'
    if (progress === 100) {
      status = 'completed'
    } else if (progress < 10) {
      status = 'new'
    }

    return {
      ...goal,
      progress,
      status,
    }
  })

  // Filter goals
  const filteredGoals = enhancedGoals.filter((goal) => {
    const matchesSearch =
      goal.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      goal.primaryFocus?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      false

    if (filterBy === 'all') return matchesSearch
    return matchesSearch && goal.status === filterBy
  })

  // Sort goals
  const sortedGoals = [...filteredGoals].sort((a, b) => {
    if (sortBy === 'date') {
      // Assuming there's a createdAt field - if not, this would need adjustment
      return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    } else if (sortBy === 'name') {
      return a.category.localeCompare(b.category)
    } else if (sortBy === 'progress') {
      return b.progress - a.progress
    }
    return 0
  })

  // Pagination logic
  const itemsPerPage = goals.meta?.per_page || 10
  const paginatedGoals = sortedGoals.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return
    setCurrentPage(page)
  }

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new':
        return '#90CAF9' // light blue
      case 'in-progress':
        return '#FFE082' // light amber
      case 'completed':
        return '#A5D6A7' // light green
      default:
        return '#E0E0E0' // light gray
    }
  }

  // Get status label
  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'new':
        return 'New'
      case 'in-progress':
        return 'In Progress'
      case 'completed':
        return 'Completed'
      default:
        return 'Unknown'
    }
  }

  // Open delete confirmation dialog
  const confirmDelete = (goal: any) => {
    setGoalToDelete(goal)
    setDeleteDialogOpen(true)
  }

  // Handle delete goal
  const handleDeleteGoal = () => {
    if (!goalToDelete) return

    setIsDeleting(true)

    // Use Inertia router to call the destroy endpoint
    router.delete(`/goals/${goalToDelete.id}`, {
      onSuccess: () => {
        // Reset state after successful deletion
        setDeleteDialogOpen(false)
        setGoalToDelete(null)
        setIsDeleting(false)

        // Check if we need to adjust current page after deletion
        const remainingItems = filteredGoals.length - 1
        const maxPage = Math.max(1, Math.ceil(remainingItems / itemsPerPage))
        if (currentPage > maxPage && currentPage > 1) {
          setCurrentPage(maxPage)
        }
      },
      onError: (errors) => {
        console.error('Failed to delete goal:', errors)
        setDeleteDialogOpen(false)
        setGoalToDelete(null)
        setIsDeleting(false)
      },
    })
  }

  return (
    <AuthLayout>
      <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6 bg-gray-50/80 ">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4 border-b">
          <div>
            <h1 className="text-2xl font-semibold flex items-center gap-2">
              <TrophyIcon className="h-6 w-6 text-amber-500" />
              Achieve your Best
            </h1>
            <p className="text-sm text-gray-500 mt-1">Stay on target with a weekly goal</p>
          </div>
          <Link href="/goals/create">
            <Button className="bg-black hover:bg-gray-800 text-white self-start md:self-auto rounded-full">
              <PlusIcon className="mr-2 h-5 w-5" />
              Create a Goal
            </Button>
          </Link>
        </div>

        {/* Flash Message */}
        {flash?.message && (
          <div
            className={`${flash.status === 'error' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200'} px-4 py-3 rounded-lg border flex items-center gap-2`}
          >
            <CheckCircleIcon className="h-5 w-5" />
            {flash.message}
          </div>
        )}

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Search goals..."
              className="pl-10 border-gray-200 rounded-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex gap-2 w-full sm:w-auto">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="border-gray-200 rounded-full">
                  <FilterIcon className="h-5 w-5 mr-2" />
                  {filterBy === 'all' ? 'All' : getStatusLabel(filterBy)}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setFilterBy('all')}>All</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterBy('new')}>New</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterBy('in-progress')}>
                  In Progress
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterBy('completed')}>
                  Completed
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[140px] border-gray-200 rounded-full">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date">Date</SelectItem>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="progress">Progress</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex border border-gray-200 rounded-full">
              <Button
                variant="ghost"
                size="icon"
                className={`rounded-l-full ${viewMode === 'list' ? 'bg-gray-100' : ''}`}
                onClick={() => setViewMode('list')}
              >
                <ListView className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className={`rounded-r-full ${viewMode === 'grid' ? 'bg-gray-100' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                <GridView className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Goals Summary Card */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-gray-200 p-3 ">
            <div className="w-8 h-8 rounded-full bg-[#f0f5a0] flex items-center justify-center mb-1 mr-4">
              <FlagIcon className="h-6 w-6 text-[#9ca03b]" />
            </div>
            <div className="space-y-0.5 leading-tight">
              <p className="text-sm text-gray-500">Total Goals</p>
              <p className="text-xl font-semibold">{filteredGoals.length}</p>
              <p className="text-xs text-gray-400">Updated {new Date().toLocaleDateString()}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-3 ">
            <div className="w-8 h-8 rounded-full bg-[#a0f5a0] flex items-center justify-center mr-4">
              <CheckCircleIcon className="h-6 w-6 text-[#3b9c3b]" />
            </div>
            <div className="space-y-0.5 leading-tight">
              <p className="text-sm text-gray-500">Completed</p>
              <h2 className="text-xl font-semibold">
                {filteredGoals.filter((g) => g.status === 'completed').length}
              </h2>
              <p className="text-xs text-gray-400">Updated {new Date().toLocaleDateString()}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-3 ">
            <div className="w-8 h-8 rounded-full bg-[#f5d0a0] flex items-center justify-center mr-4">
              <TimeIcon className="h-6 w-6 text-[#9c6b3b]" />
            </div>
            <div className="space-y-0.5 leading-tight">
              <p className="text-sm text-gray-500">In Progress</p>
              <h2 className="text-xl font-semibold">
                {filteredGoals.filter((g) => g.status === 'in-progress').length}
              </h2>
              <p className="text-xs text-gray-400">Updated {new Date().toLocaleDateString()}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-3 ">
            <div className="w-8 h-8 rounded-full bg-[#a0d0f5] flex items-center justify-center mr-4">
              <CalendarIcon className="h-6 w-6 text-[#3b6b9c]" />
            </div>
            <div>
              <p className="text-sm text-gray-500">New Goals</p>
              <h2 className="text-xl font-semibold">
                {filteredGoals.filter((g) => g.status === 'new').length}
              </h2>
              <p className="text-xs text-gray-400">Updated {new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        {/* Section Header */}
        <div className="flex items-center gap-4 py-2">
          <div className="h-px bg-gray-200 flex-grow"></div>
          <h2 className="text-gray-600 font-medium tracking-wider text-sm uppercase">
            Active Goals
          </h2>
          <div className="h-px bg-gray-200 flex-grow"></div>
        </div>

        {/* Goals List/Grid */}
        {paginatedGoals.length === 0 ? (
          <div className="text-center py-12 px-4 bg-gray-50 rounded-lg border border-dashed border-gray-300">
            <div className="bg-white inline-flex rounded-full p-4 mb-4 shadow-sm">
              <AlertIcon className="h-8 w-8 text-gray-300" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No goals found</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-6">
              {searchTerm || filterBy !== 'all'
                ? "Try adjusting your search or filter settings to find what you're looking for."
                : "You haven't added any goals yet. Create your first goal to get started on your journey."}
            </p>
            {!searchTerm && filterBy === 'all' && (
              <Button asChild className="bg-black hover:bg-gray-800 text-white rounded-full">
                <Link href="/goals/create">
                  <PlusIcon className="mr-2 h-5 w-5" />
                  Create Your First Goal
                </Link>
              </Button>
            )}
          </div>
        ) : viewMode === 'list' ? (
          <div className="space-y-3">
            {paginatedGoals.map((goal) => (
              <div
                key={goal.id}
                className="bg-white rounded-xl border border-gray-100 p-4 hover:shadow-sm transition-shadow"
              >
                <div className="flex items-center">
                  <div
                    className="w-3 h-3 rounded-full mr-3 flex-shrink-0"
                    style={{ backgroundColor: getStatusColor(goal.status) }}
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-medium text-gray-900 truncate">
                      {goal.primaryFocus}
                    </h3>
                    <p className="text-sm text-gray-500 truncate">
                      Focus: {goal.category} • {goal.timeframeDays} days
                    </p>
                  </div>
                  <div className="text-lg font-semibold mr-4">{goal.progress}%</div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreVertIcon className="h-5 w-5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/goals/${goal.id}`} className="flex items-center">
                          <EyeIcon className="h-4 w-4 mr-2" />
                          View
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href={`/goals/${goal.id}/edit`} className="flex items-center">
                          <EditIcon className="h-4 w-4 mr-2" />
                          Edit
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="flex items-center text-red-600"
                        onSelect={(e) => {
                          e.preventDefault()
                          confirmDelete(goal)
                        }}
                      >
                        <DeleteIcon className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid gap-2 md:grid-cols-1 lg:grid-cols-1">
            {paginatedGoals.map((goal) => (
              <div
                key={goal.id}
                className="bg-white rounded-xl border border-gray-50 p-2 hover:shadow-sm transition-shadow"
              >
                <div className="flex items-start">
                  <div
                    className="w-4 h-4 rounded-full mr-2 mt-2"
                    style={{ backgroundColor: getStatusColor(goal.status) }}
                  />
                  <div className="flex-1">
                    <h3 className="text-base font-medium mb-1">{goal.category}</h3>
                    <p className="text-gray-500 text-xs">Focus: {goal.primaryFocus}</p>
                  </div>
                  <div className="text-xs font-semibold p-2 w-fit bg-gray-100 rounded-full text-gray-500 ml-2">
                    status:{goal.progress}%
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 ">
                        <MoreVertIcon className="h-5 w-5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/goals/${goal.id}`} className="flex items-center">
                          <EyeIcon className="h-4 w-4 mr-2" />
                          View
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href={`/goals/${goal.id}/edit`} className="flex items-center">
                          <EditIcon className="h-4 w-4 mr-2" />
                          Edit
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="flex items-center text-red-600"
                        onSelect={(e) => {
                          e.preventDefault()
                          confirmDelete(goal)
                        }}
                      >
                        <DeleteIcon className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </div>
        )}
        {/* Pagination */}
        {filteredGoals.length > itemsPerPage && (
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
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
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
              disabled={currentPage === totalPages}
              className="rounded-full border-gray-200"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </Button>

            <span className="text-sm text-gray-500 ml-2">
              Page {currentPage} of {totalPages}
            </span>
          </div>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure you want to delete this goal?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the goal
              {goalToDelete ? ` "${goalToDelete.primaryFocus || goalToDelete.category}"` : ''}
              and remove it from your list.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-red-600 hover:bg-red-700 text-white"
              onClick={handleDeleteGoal}
              disabled={isDeleting}
            >
              {isDeleting ? 'Deleting...' : 'Delete'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AuthLayout>
  )
}
