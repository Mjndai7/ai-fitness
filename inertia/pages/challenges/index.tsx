'use client'

import { useState } from 'react'
import { Link, router } from '@inertiajs/react'
import type { PageProps } from '@inertiajs/inertia'
import type { Challenge } from '~/utils/types'
import AuthLayout from '~/layouts/auth'
import {
  MdEmojiEvents as TrophyIcon,
  MdAdd as PlusIcon,
  MdSearch as SearchIcon,
  MdFilterList as FilterIcon,
  MdChevronLeft as ChevronLeftIcon,
  MdChevronRight as ChevronRightIcon,
  MdMoreVert as MoreVertIcon,
  MdVisibility as EyeIcon,
  MdEdit as EditIcon,
  MdDelete as DeleteIcon,
  MdViewList as ListView,
  MdGridView as GridView,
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
  const filteredChallenges = enhancedChallenges.filter((challenge) => {
    const matchesSearch =
      challenge.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      challenge.details?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      false

    if (filterBy === 'all') return matchesSearch
    return matchesSearch && challenge.status === filterBy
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
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4 border-b">
          <div>
            <h1 className="text-2xl font-semibold flex items-center gap-2">
              <TrophyIcon className="h-6 w-6 text-amber-500" />
              Challenges
            </h1>
            <p className="text-sm text-gray-500 mt-1">Track your fitness goals and progress</p>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex col justisfy-between items center">
            <div className="relative flex-1 max-w-md">
              <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Search challenges..."
                className="pl-10 border-gray-200 rounded-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <a href="/challenges/create" className="no-underline">
              <Button className="bg-black hover:bg-gray-800 text-white self-start md:self-auto rounded-full">
                <PlusIcon className="mr-2 h-5 w-5" />
                Create
              </Button>
            </a>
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
                <DropdownMenuItem onClick={() => setFilterBy('upcoming')}>
                  Upcoming
                </DropdownMenuItem>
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
                <SelectItem value="duration">Duration</SelectItem>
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

        {/* Challenge List */}
        {paginatedChallenges.length === 0 ? (
          <div className="text-center py-12 px-4 bg-gray-50 rounded-lg">
            <div className="bg-white inline-flex rounded-full p-4 mb-4 shadow-sm">
              <TrophyIcon className="h-8 w-8 text-gray-300" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No challenges found</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-6">
              {searchTerm || filterBy !== 'all'
                ? "Try adjusting your search or filter settings to find what you're looking for."
                : "You haven't created any fitness challenges yet. Create your first challenge to start tracking your fitness goals."}
            </p>
            {!searchTerm && filterBy === 'all' && (
              <Button asChild className="bg-black hover:bg-gray-800 text-white rounded-full">
                <Link href="/challenges/create">
                  <PlusIcon className="mr-2 h-5 w-5" />
                  Create Your First Challenge
                </Link>
              </Button>
            )}
          </div>
        ) : viewMode === 'list' ? (
          <div className="bg-white rounded-lg h-screen overflow-hidden">
            <div className="divide-y">
              {paginatedChallenges.map((challenge) => (
                <div key={challenge.id} className="flex items-center py-2 px-4 hover:bg-gray-50">
                  <div
                    className="w-4 h-4 rounded-full mr-4 flex-shrink-0"
                    style={{ backgroundColor: getStatusColor(challenge.status) }}
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-medium text-gray-900 truncate">
                      {challenge.name}
                    </h3>
                    <p className="text-sm text-gray-500 truncate">
                      {challenge.preferredExercise} • {challenge.duration} mins •{' '}
                      {challenge.scheduledDay}
                    </p>
                  </div>
                  <div className="text-lg font-semibold mr-4">{challenge.progress}%</div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreVertIcon className="h-5 w-5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/challenges/${challenge.id}`} className="flex items-center">
                          <EyeIcon className="h-4 w-4 mr-2" />
                          View
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link
                          href={`/challenges/${challenge.id}/edit`}
                          className="flex items-center"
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
                  <div className="text-lg font-semibold">{challenge.progress}%</div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 ml-2">
                        <MoreVertIcon className="h-5 w-5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/challenges/${challenge.id}`} className="flex items-center">
                          <EyeIcon className="h-4 w-4 mr-2" />
                          View
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link
                          href={`/challenges/${challenge.id}/edit`}
                          className="flex items-center"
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
            <AlertDialogTitle>Are you sure you want to delete this challenge?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the challenge "
              {challengeToDelete?.name}" and remove it from your list.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-red-600 hover:bg-red-700 text-white"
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
