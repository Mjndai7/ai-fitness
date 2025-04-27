import React, { useState } from 'react'
import { useForm } from '@inertiajs/react'
import { User } from '~/types/user'

interface EditUserPageProps {
  user: User
}

const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{6,14}$/
const dateRegex = /^\d{4}-\d{2}-\d{2}$/

export default function MePage({ user }: EditUserPageProps) {
  const [editMode, setEditMode] = useState(false)

  const { data, setData, errors, processing, put, wasSuccessful } = useForm({
    firstName: user.firstName ?? '',
    lastName: user.lastName ?? '',
    email: user.email ?? '',
    whatsapp: user.whatsapp ?? '',
    gender: user.gender ?? 'male',
    dob: user.dob ?? '',
    userNs: user.userNs ?? '',
  })

  const [frontendErrors, setFrontendErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!data.firstName || data.firstName.trim().length < 2)
      errs.firstName = 'First name must be at least 2 characters.'
    if (!data.lastName || data.lastName.trim().length < 2)
      errs.lastName = 'Last name must be at least 2 characters.'
    if (data.email && !/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(data.email))
      errs.email = 'Invalid email format.'
    if (data.whatsapp && !phoneRegex.test(data.whatsapp))
      errs.whatsapp = 'Invalid phone number format.'
    if (data.dob && !dateRegex.test(data.dob)) errs.dob = 'DOB must be in YYYY-MM-DD format.'
    return errs
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const validation = validate()
    if (Object.keys(validation).length > 0) {
      setFrontendErrors(validation)
      return
    }
    setFrontendErrors({})
    put(route('users.updateMe'), {
      onSuccess: () => setEditMode(false),
    })
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Profile</h1>
        {!editMode ? (
          <button onClick={() => setEditMode(true)} className="btn btn-primary">
            Edit
          </button>
        ) : (
          <button onClick={() => setEditMode(false)} className="btn btn-secondary">
            Cancel
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {[
          { label: 'First Name', name: 'firstName' },
          { label: 'Last Name', name: 'lastName' },
          { label: 'Email', name: 'email' },
          { label: 'WhatsApp', name: 'whatsapp' },
          { label: 'DOB', name: 'dob', type: 'date' },
          { label: 'Referral Code', name: 'userNs' },
        ].map(({ label, name, type = 'text' }) => (
          <div key={name}>
            <label className="block font-semibold mb-1">{label}</label>
            {editMode ? (
              <input
                type={type}
                value={data[name as keyof typeof data] ?? ''}
                onChange={(e) => setData(name as keyof typeof data, e.target.value)}
                className="w-full px-3 py-2 border rounded-md"
              />
            ) : (
              <p className="text-gray-700">{user[name as keyof User] ?? '-'}</p>
            )}
            {(frontendErrors[name] || errors[name]) && (
              <p className="text-red-500 text-sm mt-1">{frontendErrors[name] || errors[name]}</p>
            )}
          </div>
        ))}

        <div>
          <label className="block font-semibold mb-1">Gender</label>
          {editMode ? (
            <select
              value={data.gender}
              onChange={(e) => setData('gender', e.target.value as 'male' | 'female')}
              className="w-full px-3 py-2 border rounded-md"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          ) : (
            <p className="text-gray-700 capitalize">{user.gender}</p>
          )}
        </div>

        {editMode && (
          <button type="submit" disabled={processing} className="btn btn-primary">
            {processing ? 'Saving...' : 'Save Changes'}
          </button>
        )}

        {wasSuccessful && !editMode && (
          <p className="text-green-600 mt-4">Profile updated successfully!</p>
        )}
      </form>
    </div>
  )
}
