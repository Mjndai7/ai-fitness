import React, { useEffect, useState } from 'react'
import {
  getAllChallenges,
  getChallenge,
  createChallenge,
  updateChallenge,
  deleteChallenge,
} from '~/utils/challenges-api'

type PreferredExercise = 'cardio' | 'strength training' | 'flexibility' | 'balance'

interface Challenge {
  id: number
  name: string | null
  details: string | null
  preferredExercise: PreferredExercise | null
  bodyPart: string | null
  duration: string | null
  scheduledDay: string | null // Expected to be in YYYY-MM-DD format
  scheduledTime: string | null // Expected to be HH:mm:ss (we trim seconds on display)
}

interface FormData {
  name: string
  details: string
  preferredExercise: PreferredExercise
  bodyPart?: string
  duration: string
  scheduledDay: string // YYYY-MM-DD
  scheduledTime: string // HH:mm
}

export default function ChallengeManager() {
  const [challenges, setChallenges] = useState<Challenge[]>([])
  const [selectedChallengeId, setSelectedChallengeId] = useState<number | null>(null)
  const [formData, setFormData] = useState<FormData>({
    name: '',
    details: '',
    preferredExercise: 'cardio',
    bodyPart: '',
    duration: '',
    scheduledDay: '',
    scheduledTime: '',
  })
  const [isEditing, setIsEditing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Load challenges on mount
  const loadChallenges = async () => {
    try {
      const data = await getAllChallenges()
      setChallenges(data)
    } catch (err: any) {
      setError(err.message || 'Failed to fetch challenges')
    }
  }

  useEffect(() => {
    loadChallenges()
  }, [])

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (isEditing && selectedChallengeId !== null) {
        await updateChallenge(selectedChallengeId, formData)
      } else {
        await createChallenge(formData)
      }
      // Clear the form
      setFormData({
        name: '',
        details: '',
        preferredExercise: 'cardio',
        bodyPart: '',
        duration: '',
        scheduledDay: '',
        scheduledTime: '',
      })
      setIsEditing(false)
      setSelectedChallengeId(null)
      loadChallenges()
      setError(null)
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    }
  }

  const handleEdit = async (id: number) => {
    try {
      const challenge = await getChallenge(id)
      setFormData({
        name: challenge.name || '',
        details: challenge.details || '',
        preferredExercise: (challenge.preferredExercise as PreferredExercise) || 'cardio',
        bodyPart: challenge.bodyPart || '',
        duration: challenge.duration || '',
        scheduledDay: challenge.scheduledDay || '',
        // Assuming scheduledTime is stored as HH:mm:ss, we trim seconds for the input field.
        scheduledTime: challenge.scheduledTime ? challenge.scheduledTime.substring(0, 5) : '',
      })
      setSelectedChallengeId(id)
      setIsEditing(true)
      setError(null)
    } catch (err: any) {
      setError(err.message || 'Failed to fetch challenge')
    }
  }

  const handleDelete = async (id: number) => {
    try {
      await deleteChallenge(id)
      loadChallenges()
    } catch (err: any) {
      setError(err.message || 'Failed to delete challenge')
    }
  }

  const handleCancelEdit = () => {
    setIsEditing(false)
    setSelectedChallengeId(null)
    setFormData({
      name: '',
      details: '',
      preferredExercise: 'cardio',
      bodyPart: '',
      duration: '',
      scheduledDay: '',
      scheduledTime: '',
    })
    setError(null)
  }

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Challenge Manager</h1>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      {/* Form for Create / Update */}
      <form onSubmit={handleSubmit} className="mb-6 space-y-4 border p-4 rounded">
        <div>
          <label className="block">Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="border rounded w-full p-2"
            required
          />
        </div>
        <div>
          <label className="block">Details:</label>
          <textarea
            name="details"
            value={formData.details}
            onChange={handleInputChange}
            className="border rounded w-full p-2"
            required
          />
        </div>
        <div>
          <label className="block">Preferred Exercise:</label>
          <select
            name="preferredExercise"
            value={formData.preferredExercise}
            onChange={handleInputChange}
            className="border rounded w-full p-2"
          >
            <option value="cardio">Cardio</option>
            <option value="strength training">Strength Training</option>
            <option value="flexibility">Flexibility</option>
            <option value="balance">Balance</option>
          </select>
        </div>
        <div>
          <label className="block">Body Part:</label>
          <input
            type="text"
            name="bodyPart"
            value={formData.bodyPart}
            onChange={handleInputChange}
            className="border rounded w-full p-2"
          />
        </div>
        <div>
          <label className="block">Duration:</label>
          <input
            type="text"
            name="duration"
            value={formData.duration}
            onChange={handleInputChange}
            className="border rounded w-full p-2"
            required
          />
        </div>
        <div>
          <label className="block">Scheduled Day:</label>
          <input
            type="date"
            name="scheduledDay"
            value={formData.scheduledDay}
            onChange={handleInputChange}
            className="border rounded w-full p-2"
            required
          />
        </div>
        <div>
          <label className="block">Scheduled Time:</label>
          <input
            type="time"
            name="scheduledTime"
            value={formData.scheduledTime}
            onChange={handleInputChange}
            className="border rounded w-full p-2"
            required
          />
        </div>
        <div className="flex space-x-4">
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
            {isEditing ? 'Update Challenge' : 'Create Challenge'}
          </button>
          {isEditing && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="bg-gray-600 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* List of challenges */}
      <div>
        <h2 className="text-xl font-bold mb-4">Existing Challenges</h2>
        {challenges.length === 0 ? (
          <p>No challenges available.</p>
        ) : (
          <ul className="space-y-4">
            {challenges.map((challenge) => (
              <li
                key={challenge.id}
                className="border p-4 rounded flex justify-between items-center"
              >
                <div>
                  <p>
                    <strong>Name:</strong> {challenge.name}
                  </p>
                  <p>
                    <strong>Details:</strong> {challenge.details}
                  </p>
                  <p>
                    <strong>Preferred Exercise:</strong> {challenge.preferredExercise}
                  </p>
                  <p>
                    <strong>Body Part:</strong> {challenge.bodyPart}
                  </p>
                  <p>
                    <strong>Duration:</strong> {challenge.duration}
                  </p>
                  <p>
                    <strong>Scheduled Day:</strong> {challenge.scheduledDay}
                  </p>
                  <p>
                    <strong>Scheduled Time:</strong>{' '}
                    {challenge.scheduledTime ? challenge.scheduledTime.substring(0, 5) : ''}
                  </p>
                </div>
                <div className="space-x-2">
                  <button
                    onClick={() => handleEdit(challenge.id)}
                    className="text-blue-500 hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(challenge.id)}
                    className="text-red-500 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
