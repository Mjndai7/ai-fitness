import React from 'react'

interface ChallengeFormProps {
  data: {
    name: string
    details?: string
    preferredExercise: string
    bodyPart?: string
    duration?: string // HH:mm format
    scheduledDay?: string
    scheduledTime?: string // HH:mm:ss format
  }
  setData: (key: string, value: any) => void
  processing: boolean
  onSubmit: (e: React.FormEvent) => void
  submitLabel: string
  errors?: Record<string, string>
}

export default function ChallengeForm({
  data,
  setData,
  processing,
  onSubmit,
  submitLabel,
  errors = {},
}: ChallengeFormProps) {
  // Format time to HH:mm:ss if needed
  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const [hour, minute] = value.split(':')
    const formatted = `${hour}:${minute}:00` // append seconds
    setData('scheduledTime', formatted)
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {/* Name */}
      <div>
        <input
          className="w-full p-2 border rounded"
          placeholder="Name"
          value={data.name}
          onChange={(e) => setData('name', e.target.value)}
        />
        {errors.name && <p className="text-red-600 text-sm">{errors.name}</p>}
      </div>

      {/* Details */}
      <div>
        <textarea
          className="w-full p-2 border rounded"
          placeholder="Details"
          value={data.details}
          onChange={(e) => setData('details', e.target.value)}
        />
        {errors.details && <p className="text-red-600 text-sm">{errors.details}</p>}
      </div>

      {/* Preferred Exercise */}
      <div>
        <select
          className="w-full p-2 border rounded"
          value={data.preferredExercise}
          onChange={(e) => setData('preferredExercise', e.target.value)}
        >
          <option value="">Select Exercise</option>
          <option value="cardio">Cardio</option>
          <option value="strength training">Strength Training</option>
          <option value="flexibility">Flexibility</option>
          <option value="balance">Balance</option>
        </select>
        {errors.preferredExercise && (
          <p className="text-red-600 text-sm">{errors.preferredExercise}</p>
        )}
      </div>

      {/* Body Part */}
      <div>
        <input
          className="w-full p-2 border rounded"
          placeholder="Body Part"
          value={data.bodyPart || ''}
          onChange={(e) => setData('bodyPart', e.target.value)}
        />
        {errors.bodyPart && <p className="text-red-600 text-sm">{errors.bodyPart}</p>}
      </div>

      {/* Duration - HH:mm */}
      <div>
        <input
          type="time"
          className="w-full p-2 border rounded"
          placeholder="Duration (HH:mm)"
          step="60"
          value={data.duration || ''}
          onChange={(e) => setData('duration', e.target.value)}
        />
        {errors.duration && <p className="text-red-600 text-sm">{errors.duration}</p>}
      </div>

      {/* Scheduled Day */}
      <div>
        <input
          type="date"
          className="w-full p-2 border rounded"
          value={data.scheduledDay || ''}
          onChange={(e) => setData('scheduledDay', e.target.value)}
        />
        {errors.scheduledDay && <p className="text-red-600 text-sm">{errors.scheduledDay}</p>}
      </div>

      {/* Scheduled Time - HH:mm:ss */}
      <div>
        <input
          type="time"
          className="w-full p-2 border rounded"
          value={data.scheduledTime?.slice(0, 5) || ''} // show as HH:mm in UI
          onChange={handleTimeChange}
        />
        {errors.scheduledTime && <p className="text-red-600 text-sm">{errors.scheduledTime}</p>}
      </div>

      {/* Submit */}
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        disabled={processing}
        type="submit"
      >
        {submitLabel}
      </button>
    </form>
  )
}
