'use client'

import { useState } from 'react'
import { Link, router } from '@inertiajs/react'
import type { PageProps } from '@inertiajs/inertia'
import type { Challenge } from '~/utils/types'
import AuthLayout from '~/layouts/auth'
import {
  MdEmojiEvents as TrophyIcon,
  MdChevronLeft as ChevronLeftIcon,
  MdChevronRight as ChevronRightIcon,
  MdMoreVert as MoreVertIcon,
  MdVisibility as EyeIcon,
  MdEdit as EditIcon,
  MdDelete as DeleteIcon,
  MdViewList as ListView,
  MdGridView as GridView,
  MdCalendarMonth as CalendarIcon,
} from 'react-icons/md'
import { Button } from '~/components/ui/button'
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
import { BiPlusCircle } from 'react-icons/bi'

// 1. Add import for the calendar component
import { Calendar } from '~/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '~/components/ui/popover'

interface IndexPageProps extends PageProps {
  challenges: {
    data: Challenge[]
    meta: {
      current_page: number
      last_page: number
      per_page: number
      total: number
    }
  }
}

export default function ChallengeIndex({ challenges }: IndexPageProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterBy, setFilterBy] = useState('all')
  const [sortBy, setSortBy] = useState('date')
  const [currentPage, setCurrentPage] = useState(challenges.meta.current_page || 1)
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list')
  const totalPages = challenges.meta.last_page || 1

  // Date selection state
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [selectedMealType, setSelectedMealType] = useState('all')

  // 2. Add state for calendar visibility
  const [calendarOpen, setCalendarOpen] = useState(false)

  // Format date for display
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
  }

  // Navigate to previous/next day
  const navigateDate = (direction: 'prev' | 'next') => {
    const newDate = new Date(selectedDate)
    if (direction === 'prev') {
      newDate.setDate(newDate.getDate() - 1)
    } else {
      newDate.setDate(newDate.getDate() + 1)
    }
    setSelectedDate(newDate)
  }

  // Delete confirmation dialog state
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [challengeToDelete, setChallengeToDelete] = useState<Challenge | null>(null)

  // Get current date for comparison
  const currentDate = new Date()

  // Add status to challenges
  const enhancedChallenges = challenges.data.map((challenge) => {
    const scheduleDate = new Date(`${challenge.scheduledDay} ${challenge.scheduledTime}`)
    let status = 'upcoming'

    if (scheduleDate < currentDate) {
      status = 'completed'
    } else if (Math.abs(scheduleDate.getTime() - currentDate.getTime()) < 24 * 60 * 60 * 1000) {
      status = 'in-progress'
    }

    // Mock progress data (would come from the backend in a real app)
    const progress =
      status === 'completed'
        ? 100
        : status === 'in-progress'
          ? Math.floor(Math.random() * 70) + 10
          : 0

    return {
      ...challenge,
      status,
      progress,
    }
  })

  // Filter challenges
  // 4. Update the filteredChallenges logic to filter by selected date
  const filteredChallenges = enhancedChallenges.filter((challenge) => {
    // Check if the challenge date matches the selected date
    const challengeDate = new Date(challenge.scheduledDay)
    const selectedDateString = selectedDate.toISOString().split('T')[0]
    const challengeDateString = challengeDate.toISOString().split('T')[0]
    const dateMatches = challengeDateString === selectedDateString

    // Apply meal type filter if not "all"
    const mealTypeMatches =
      selectedMealType === 'all' ||
      (challenge.timeOfDay && challenge.timeOfDay.toLowerCase() === selectedMealType.toLowerCase())

    // Apply search term filter
    const matchesSearch =
      challenge.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      challenge.details?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      false

    // Apply status filter if not "all"
    const statusMatches = filterBy === 'all' || challenge.status === filterBy

    return dateMatches && mealTypeMatches && matchesSearch && statusMatches
  })

  // Sort challenges
  const sortedChallenges = [...filteredChallenges].sort((a, b) => {
    if (sortBy === 'date') {
      return (
        new Date(`${b.scheduledDay} ${b.scheduledTime}`).getTime() -
        new Date(`${a.scheduledDay} ${a.scheduledTime}`).getTime()
      )
    } else if (sortBy === 'name') {
      return (a.name ?? '').localeCompare(b.name ?? '')
    } else if (sortBy === 'duration') {
      return (b.duration ?? 0) - (a.duration ?? 0)
    }
    return 0
  })

  // Pagination logic
  const itemsPerPage = challenges.meta.per_page || 9
  const paginatedChallenges = sortedChallenges.slice(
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
      case 'upcoming':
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
      case 'upcoming':
        return 'Upcoming'
      case 'in-progress':
        return 'In Progress'
      case 'completed':
        return 'Completed'
      default:
        return 'Unknown'
    }
  }

  // Open delete confirmation dialog
  const confirmDelete = (challenge: Challenge) => {
    setChallengeToDelete(challenge)
    setDeleteDialogOpen(true)
  }

  // Handle delete challenge
  const handleDeleteChallenge = () => {
    if (!challengeToDelete) return

    // Use Inertia router to call the destroy endpoint
    router.delete(`/challenges/${challengeToDelete.id}`, {
      onSuccess: () => {
        // Reset state after successful deletion
        setDeleteDialogOpen(false)
        setChallengeToDelete(null)

        // Check if we need to adjust current page after deletion
        const remainingItems = filteredChallenges.length - 1
        const maxPage = Math.max(1, Math.ceil(remainingItems / itemsPerPage))
        if (currentPage > maxPage && currentPage > 1) {
          setCurrentPage(maxPage)
        }
      },
      onError: (errors) => {
        console.error('Failed to delete challenge:', errors)
        setDeleteDialogOpen(false)
        setChallengeToDelete(null)
      },
    })
  }

  return (
    <AuthLayout>
      <div className="max-w-6xl mx-auto md:p-6 space-y-6">
        {/* Header */}
        <div className="flex mx-4 mt-4 flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4 border-b">
          <div>
            <h1 className="text-xl font-semibold flex items-center gap-2">Challenges</h1>
            <p className="text-sm text-gray-500 mt-1">Track your fitness goals and progress</p>
          </div>
        </div>

        {/* Date Search Interface - NEW */}
        <div className="bg-white rounded-lg shadow-sm ">
          {/* Date Navigation */}
          {/* 3. Replace the date navigation section with this updated version that includes a calendar */}
          <div className="flex bg-gray-50 items-center justify-between px-4 py-3">
            <button
              onClick={() => navigateDate('prev')}
              className="p-2 text-gray-600 hover:text-gray-900"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>

            <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
              <PopoverTrigger asChild>
                <button className="flex items-center px-3 py-1 rounded-md hover:bg-gray-100">
                  <CalendarIcon className="h-5 w-5 mr-2 text-gray-500" />
                  <span className="text-base font-medium">{formatDate(selectedDate)}</span>
                </button>
              </PopoverTrigger>
              <PopoverContent className="p-0 w-auto" align="center">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => {
                    if (date) {
                      setSelectedDate(date)
                      setCalendarOpen(false)
                    }
                  }}
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            <button
              onClick={() => navigateDate('next')}
              className="p-2 text-gray-600 hover:text-gray-900"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </div>

          {/* Title */}
          <div className="text-center pb-2">
            <h2 className="text-lg font-medium">My workouts</h2>
          </div>

          {/* Green Line Separator */}
          <div className="h-1 bg-green-500"></div>

          {/* Meal Type Filters */}
          <div className="flex overflow-x-auto px-2 py-2 border-b">
            <button
              className={`px-4 py-2 rounded-full text-sm font-medium mx-1 whitespace-nowrap ${
                selectedMealType === 'all' ? 'bg-black text-white' : 'bg-white text-gray-700'
              }`}
              onClick={() => setSelectedMealType('all')}
            >
              All
            </button>
            <button
              className={`px-4 py-2 rounded-full text-sm font-medium mx-1 whitespace-nowrap ${
                selectedMealType === 'morning' ? 'bg-black text-white' : 'bg-white text-gray-700'
              }`}
              onClick={() => setSelectedMealType('morning')}
            >
              Morning
            </button>
            <button
              className={`px-4 py-2 rounded-full text-sm font-medium mx-1 whitespace-nowrap ${
                selectedMealType === 'afternoon' ? 'bg-black text-white' : 'bg-white text-gray-700'
              }`}
              onClick={() => setSelectedMealType('afternoon')}
            >
              Afternoon
            </button>
            <button
              className={`px-4 py-2 rounded-full text-sm font-medium mx-1 whitespace-nowrap ${
                selectedMealType === 'evening' ? 'bg-black text-white' : 'bg-white text-gray-700'
              }`}
              onClick={() => setSelectedMealType('evening')}
            >
              Evening
            </button>
            <button
              className={`px-4 py-2 rounded-full text-sm font-medium mx-1 whitespace-nowrap ${
                selectedMealType === 'anytime' ? 'bg-black text-white' : 'bg-white text-gray-700'
              }`}
              onClick={() => setSelectedMealType('anytime')}
            >
              Anytime
            </button>
          </div>

          {/* View Controls */}
          <div className="flex justify-between items-center px-4 py-2">
            <div className="flex space-x-2">
              <button
                className={`p-2 rounded ${viewMode === 'list' ? 'bg-gray-100' : ''}`}
                onClick={() => setViewMode('list')}
              >
                <ListView className="h-5 w-5" />
              </button>
              <button
                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-gray-100' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                <GridView className="h-5 w-5" />
              </button>
            </div>

            <Button
              className="bg-gray-900 hover:bg-black text-white rounded-full px-5 py-2"
              asChild
            >
              <a href="/challenges/create" className="no-underline flex items-center">
                <span className="mr-1">Create</span>
              </a>
            </Button>
          </div>
        </div>

        {/* Challenge List */}
        {paginatedChallenges.length === 0 ? (
          <div className="text-center pb-12 pt-4 px-4 bg-gray-50 rounded-lg">
            <div className="bg-white inline-flex rounded-full p-4 mb-4 shadow-sm">
              <TrophyIcon className="h-8 w-8 text-gray-300" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No workouts found</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-6">
              {searchTerm || filterBy !== 'all'
                ? "Try adjusting your search or filter settings to find what you're looking for."
                : 'Create your first challenge to start tracking your fitness goals.'}
            </p>
            {!searchTerm && filterBy === 'all' && (
              <Button
                asChild
                className="bg-black hover:bg-gray-800 text-white rounded-3xl py-6 px-4"
              >
                <Link href="/challenges/create" className="no-underline ">
                  <BiPlusCircle className="mr-2 h-5 w-5" />
                  Create Your First Challenge
                </Link>
              </Button>
            )}
          </div>
        ) : viewMode === 'list' ? (
          <div className="bg-white flex items-start rounded-lg overflow-hidden border-b ">
            <div className="divide-y">
              {paginatedChallenges.map((challenge) => (
                <div
                  key={challenge.id}
                  className="flex items-start p-2 md:px-4 hover:bg-gray-50 transition-colors"
                >
                  <div
                    className="w-4 h-4 rounded-full mr-4 flex-shrink-0 mt-1.5"
                    style={{ backgroundColor: getStatusColor(challenge.status) }}
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-medium text-gray-900 truncate">
                      {challenge.name}
                    </h3>
                    <p className="text-sm text-gray-500 truncate">
                      {challenge.preferredExercise} • {challenge.duration} mins
                    </p>
                  </div>
                  <div className="text-xs font-semibold mt-2">status:{challenge.progress}%</div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreVertIcon className="h-5 w-5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild className="bg-white">
                        <Link
                          href={`/challenges/${challenge.id}`}
                          className="flex items-center no-underline text-gray-700 hover:text-brand"
                        >
                          <EyeIcon className="h-4 w-4 mr-1" />
                          View
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link
                          href={`/challenges/${challenge.id}/edit`}
                          className="flex items-center no-underline text-gray-700 hover:text-brand"
                        >
                          <EditIcon className="h-4 w-4 mr-1" />
                          Edit
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="flex items-center no-underline text-gray-700 hover:text-brand"
                        onSelect={(e) => {
                          e.preventDefault()
                          confirmDelete(challenge)
                        }}
                      >
                        <DeleteIcon className="h-4 w-4 mr-1" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {paginatedChallenges.map((challenge) => (
              <div
                key={challenge.id}
                className="bg-white rounded-lg p-5 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-start">
                  <div
                    className="w-4 h-4 rounded-full mr-3 mt-1.5"
                    style={{ backgroundColor: getStatusColor(challenge.status) }}
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-medium mb-1">{challenge.name}</h3>
                    <p className="text-gray-500 text-sm">
                      {challenge.preferredExercise} • {challenge.duration} mins
                    </p>
                  </div>
                  <div className="text-md font-semibold text-gray-700">{challenge.progress}%</div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 ">
                        <MoreVertIcon className="h-5 w-5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-white">
                      <DropdownMenuItem asChild className="bg-white">
                        <Link href={`/challenges/${challenge.id}`} className="flex items-center">
                          <EyeIcon className="h-4 w-4 mr-2" />
                          View
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild className="bg-white">
                        <Link
                          href={`/challenges/${challenge.id}/edit`}
                          className="flex items-center no-underline"
                        >
                          <EditIcon className="h-4 w-4 mr-2" />
                          Edit
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="flex items-center text-red-600"
                        onSelect={(e) => {
                          e.preventDefault()
                          confirmDelete(challenge)
                        }}
                      >
                        <DeleteIcon className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <p className="text-sm text-gray-500 mt-4">
                  {challenge.status === 'completed'
                    ? 'Completed'
                    : challenge.status === 'in-progress'
                      ? `In progress - ${challenge.scheduledDay}`
                      : `Scheduled for ${challenge.scheduledDay}`}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {filteredChallenges.length > itemsPerPage && (
          <div className="flex justify-center items-center gap-2 pt-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="rounded-xl border-gray-200"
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
                  className={`rounded-xl min-w-[2.5rem] ${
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
              className="rounded-xl border-gray-200"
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
        <AlertDialogContent className="max-w-sm bg-white rounded">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure you want to delete this challenge?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the challenge "
              {challengeToDelete?.name}" and remove it from your list.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-red-600 hover:bg-red-700 text-white mt-2"
              onClick={handleDeleteChallenge}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AuthLayout>
  )
}
