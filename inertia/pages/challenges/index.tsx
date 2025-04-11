import React from 'react'
import { Link, usePage } from '@inertiajs/react'
import type { PageProps } from '@inertiajs/inertia'
import type { Challenge } from '~/utilstypes'

interface IndexPageProps extends PageProps {
  challenges: Challenge[]
}

export default function ChallengeIndex({ challenges }: IndexPageProps) {
  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Challenges</h1>
        <Link
          href="/challenges/create"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Create Challenge
        </Link>
      </div>

      <div className="grid gap-6">
        {challenges.length === 0 ? (
          <p className="text-gray-500">No challenges available.</p>
        ) : (
          challenges.data.map((challenge) => (
            <div
              key={challenge.id}
              className="border rounded p-4 shadow-sm hover:shadow-md transition"
            >
              <h2 className="text-xl font-semibold">{challenge.name}</h2>
              <p className="text-gray-600 mb-2">{challenge.details}</p>
              <div className="text-sm text-gray-500 mb-2">
                <span className="mr-4">Exercise: {challenge.preferredExercise}</span>
                <span className="mr-4">Target: {challenge.bodyPart}</span>
                <span>Duration: {challenge.duration} mins</span>
              </div>
              <div className="text-sm text-gray-500 mb-4">
                <span className="mr-4">
                  Scheduled: {challenge.scheduledDay} at {challenge.scheduledTime}
                </span>
              </div>

              <div className="flex gap-3">
                <Link
                  href={`/challenges/${challenge.id}`}
                  className="text-blue-600 hover:underline"
                >
                  View
                </Link>
                <Link
                  href={`/challenges/${challenge.id}/edit`}
                  className="text-yellow-600 hover:underline"
                >
                  Edit
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
