import React from 'react'

interface ChallengeFormProps {
  data: {
    name: string
    details?: string
    preferredExercise: string
    bodyPart?: string
    duration?: string
    scheduledDay?: string
    scheduledTime?: string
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
  // Extract hours and minutes from the duration string (if available)
  const [durationHours, durationMinutes] = (data.duration || '00:00').split(':')

  // Handle duration hour change
  const handleDurationHoursChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newHours = e.target.value.padStart(2, '0')
    const minutes = durationMinutes || '00'
    setData('duration', `${newHours}:${minutes}`)
  }

  // Handle duration minute change
  const handleDurationMinutesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const hours = durationHours || '00'
    const newMinutes = e.target.value.padStart(2, '0')
    setData('duration', `${hours}:${newMinutes}`)
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {/* Name */}
      <div>
        <label className="block mb-1 font-semibold">Name</label>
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
        <label className="block mb-1 font-semibold">Details</label>
        <textarea
          className="w-full p-2 border rounded"
          placeholder="Details"
          value={data.details || ''}
          onChange={(e) => setData('details', e.target.value)}
        />
        {errors.details && <p className="text-red-600 text-sm">{errors.details}</p>}
      </div>

      {/* Preferred Exercise */}
      <div>
        <label className="block mb-1 font-semibold">Preferred Exercise</label>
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
        <label className="block mb-1 font-semibold">Body Part</label>
        <input
          className="w-full p-2 border rounded"
          placeholder="Body Part"
          value={data.bodyPart || ''}
          onChange={(e) => setData('bodyPart', e.target.value)}
        />
        {errors.bodyPart && <p className="text-red-600 text-sm">{errors.bodyPart}</p>}
      </div>

      {/* Duration */}
      <div>
        <div className="flex space-x-4">
          {/* Hours Input */}
          <input
            type="number"
            min="0"
            max="23"
            className="w-full p-2 border rounded"
            placeholder="Hours"
            value={durationHours}
            onChange={(e) => {
              const paddedHours = String(
                Math.min(23, Math.max(0, parseInt(e.target.value) || 0))
              ).padStart(2, '0')
              setData('duration', `${paddedHours}:${durationMinutes?.padStart(2, '0') || '00'}`)
            }}
          />

          {/* Minutes Input */}
          <input
            type="number"
            min="0"
            max="59"
            className="w-full p-2 border rounded"
            placeholder="Minutes"
            value={durationMinutes}
            onChange={(e) => {
              const paddedMinutes = String(
                Math.min(59, Math.max(0, parseInt(e.target.value) || 0))
              ).padStart(2, '0')
              setData('duration', `${durationHours?.padStart(2, '0') || '00'}:${paddedMinutes}`)
            }}
          />
        </div>
        {errors.duration && <p className="text-red-600 text-sm">{errors.duration}</p>}
      </div>

      {/* Scheduled Day */}
      <div>
        <label className="block mb-1 font-semibold">Scheduled Day</label>
        <input
          type="date"
          className="w-full p-2 border rounded"
          value={data.scheduledDay || ''}
          onChange={(e) => setData('scheduledDay', e.target.value)}
        />
        {errors.scheduledDay && <p className="text-red-600 text-sm">{errors.scheduledDay}</p>}
      </div>

      {/* Scheduled Time */}
      <div>
        <label className="block mb-1 font-semibold">Scheduled Time (HH:mm)</label>
        <input
          type="time"
          className="w-full p-2 border rounded"
          value={data.scheduledTime || ''}
          onChange={(e) => setData('scheduledTime', e.target.value)}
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
