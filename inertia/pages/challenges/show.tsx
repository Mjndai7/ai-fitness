'use client'

import { Link } from '@inertiajs/react'
import type { PageProps } from '@inertiajs/inertia'
import type { Challenge } from '~/utils/types'
import AuthLayout from '~/layouts/auth'
import { Dumbbell, Target, Calendar, Clock, ArrowLeft, Edit } from 'lucide-react'
import { Button } from '~/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'
import { Progress } from '~/components/ui/progress'

interface ShowPageProps extends PageProps {
  challenge: Challenge
}

export default function ChallengeShow({ challenge }: ShowPageProps) {
  const currentDate = new Date()
  const scheduleDate = new Date(`${challenge.scheduledDay} ${challenge.scheduledTime}`)

  let status = 'upcoming'
  if (scheduleDate < currentDate) {
    status = 'completed'
  } else if (Math.abs(scheduleDate.getTime() - currentDate.getTime()) < 24 * 60 * 60 * 1000) {
    status = 'in-progress'
  }

  const progress =
    status === 'completed'
      ? 100
      : status === 'in-progress'
        ? Math.floor(Math.random() * 70) + 10
        : 0

  return (
    <AuthLayout>
      <div className="max-w-4xl mx-auto p-6 space-y-6 bg-white h-screen">
        <Card>
          <CardHeader className="mb-1">
            <div className="flex col gap-2 items-center text-xl font-semibold w-fit">
              <Link href="/challenges" className="no-underline w-fit">
                <ArrowLeft className="h-4 w-4 mr-2" />
              </Link>
              {challenge.name}
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-gray-600">{challenge.details}</p>
            <div className="space-y-2 gap-4 text-sm">
              <div className="flex items-center gap-2 ">
                <Dumbbell className="h-4 w-4 text-gray-500" />
                {challenge.preferredExercise}
              </div>
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-gray-500" />
                {challenge.bodyPart}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-gray-500" />
                {challenge.duration} mins
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gray-500" />
                {challenge.scheduledDay}
              </div>
            </div>

            {status !== 'upcoming' && (
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>Progress</span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            )}
            <div className="flex items-center justify-between ">
              <Button asChild variant="outline" className="p-2 no-border"></Button>
              <Button asChild className="bg-gray-800 hover:bg-gray-900 text-white rounded">
                <Link href={`/challenges/${challenge.id}/edit`} className="no-underline">
                  <Edit className="h-4 w-4 mr-2 " />
                  Edit Challenge
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AuthLayout>
  )
}
