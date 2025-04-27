'use client'

import { useState } from 'react'
import { Link } from '@inertiajs/react'
import type { PageProps } from '@inertiajs/inertia'
import type { Challenge } from '~/utils/types'
import AuthLayout from '~/layouts/auth'
import {
  Trophy,
  Plus,
  Calendar,
  Clock,
  Target,
  Dumbbell,
  Eye,
  Edit,
  Search,
  Info,
  ArrowUpDown,
} from 'lucide-react'
import { Button } from '~/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '~/components/ui/card'
import { Badge } from '~/components/ui/badge'
import { Input } from '~/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger } from '~/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '~/components/ui/tabs'
import { Progress } from '~/components/ui/progress'

interface IndexPageProps extends PageProps {
  challenges: {
    data: Challenge[]
    meta: any
  }
}

export default function ChallengeIndex({ challenges }: IndexPageProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterBy, setFilterBy] = useState('all')
  const [sortBy, setSortBy] = useState('date')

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
      false ||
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
      return a.name.localeCompare(b.name)
    } else if (sortBy === 'duration') {
      return b.duration - a.duration
    }
    return 0
  })

  // Get status badge color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'bg-blue-100 text-blue-800'
      case 'in-progress':
        return 'bg-amber-100 text-amber-800'
      case 'completed':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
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

  return (
    <AuthLayout>
      <div className="max-w-6xl mx-auto p-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Trophy className="h-8 w-8 text-amber-500" />
              Fitness Challenges
            </h1>
            <p className="text-gray-600 mt-1">
              Setting specific fitness challenges helps you stay motivated and track your progress
              over time.
            </p>
          </div>
          <a href="/challenges/create">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white self-start md:self-auto">
              <Plus className="mr-2 h-4 w-4" />
              Create Challenge
            </Button>
          </a>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <TabsList className="bg-gray-100">
              <TabsTrigger value="all" onClick={() => setFilterBy('all')}>
                All
              </TabsTrigger>
              <TabsTrigger value="upcoming" onClick={() => setFilterBy('upcoming')}>
                Upcoming
              </TabsTrigger>
              <TabsTrigger value="in-progress" onClick={() => setFilterBy('in-progress')}>
                In Progress
              </TabsTrigger>
              <TabsTrigger value="completed" onClick={() => setFilterBy('completed')}>
                Completed
              </TabsTrigger>
            </TabsList>

            <div className="flex gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Input
                  placeholder="Search challenges..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]">
                  <div className="flex items-center">
                    <ArrowUpDown className="mr-2 h-3.5 w-3.5" />
                    <span>Sort by</span>
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date">Date</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="duration">Duration</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <TabsContent value="all" className="mt-0">
            {renderChallenges()}
          </TabsContent>
          <TabsContent value="upcoming" className="mt-0">
            {renderChallenges()}
          </TabsContent>
          <TabsContent value="in-progress" className="mt-0">
            {renderChallenges()}
          </TabsContent>
          <TabsContent value="completed" className="mt-0">
            {renderChallenges()}
          </TabsContent>
        </Tabs>
      </div>
    </AuthLayout>
  )

  function renderChallenges() {
    if (sortedChallenges.length === 0) {
      return (
        <div className="text-center py-12 px-4">
          <div className="bg-gray-100 inline-flex rounded-full p-4 mb-4">
            <Trophy className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No challenges found</h3>
          <p className="text-gray-500 max-w-md mx-auto mb-6">
            {searchTerm || filterBy !== 'all'
              ? "Try adjusting your search or filter settings to find what you're looking for."
              : "You haven't created any fitness challenges yet. Create your first challenge to start tracking your fitness goals."}
          </p>
          {!searchTerm && filterBy === 'all' && (
            <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
              <Link href="/challenges/create">
                <Plus className="mr-2 h-4 w-4" />
                Create Your First Challenge
              </Link>
            </Button>
          )}
        </div>
      )
    }

    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {sortedChallenges.map((challenge) => (
          <Card key={challenge.id} className="overflow-hidden transition-all hover:shadow-md">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <CardTitle className="text-xl">{challenge.name}</CardTitle>
                <Badge className={getStatusColor(challenge.status)}>
                  {getStatusLabel(challenge.status)}
                </Badge>
              </div>
              <CardDescription className="line-clamp-2">{challenge.details}</CardDescription>
            </CardHeader>
            <CardContent className="pb-2">
              <div className="grid grid-cols-2 gap-y-2 text-sm mb-4">
                <div className="flex items-center gap-1.5">
                  <Dumbbell className="h-4 w-4 text-gray-500" />
                  <span>{challenge.preferredExercise}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Target className="h-4 w-4 text-gray-500" />
                  <span>{challenge.bodyPart}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-gray-500" />
                  <span>{challenge.duration} mins</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span>{challenge.scheduledDay}</span>
                </div>
              </div>

              {challenge.status !== 'upcoming' && (
                <div className="space-y-1 mb-2">
                  <div className="flex justify-between text-xs">
                    <span>Progress</span>
                    <span>{challenge.progress}%</span>
                  </div>
                  <Progress value={challenge.progress} className="h-2" />
                </div>
              )}
            </CardContent>
            <CardFooter className="flex justify-between pt-2 pb-4">
              <Button variant="outline" size="sm" asChild>
                <Link href={`/challenges/${challenge.id}`}>
                  <Eye className="h-3.5 w-3.5 mr-1" />
                  View
                </Link>
              </Button>
              <Button
                variant="outline"
                size="sm"
                asChild
                className="text-amber-600 border-amber-200 hover:bg-amber-50"
              >
                <Link href={`/challenges/${challenge.id}/edit`}>
                  <Edit className="h-3.5 w-3.5 mr-1" />
                  Edit
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    )
  }
}
