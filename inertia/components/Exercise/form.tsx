import { useForm, router } from '@inertiajs/react'
import React from 'react'
import { User } from '~/types/user'

interface Props {
  user: User
}

export default function Form({ user }: Props) {
  const { data, setData, errors, processing, put } = useForm({
    firstName: user.firstName || '',
    lastName: user.lastName || '',
    email: user.email || '',
    whatsapp: user.whatsapp || '',
    gender: user.gender || 'male',
    dob: user.dob || '',
    myBuddyRefer: user.myBuddyRefer || '',
  })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    put(route('users.updateMe'))
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label>First Name</label>
        <input value={data.firstName} onChange={(e) => setData('firstName', e.target.value)} />
        <div>{errors.firstName}</div>
      </div>
      <div>
        <label>Last Name</label>
        <input value={data.lastName} onChange={(e) => setData('lastName', e.target.value)} />
        <div>{errors.lastName}</div>
      </div>
      <div>
        <label>Email</label>
        <input value={data.email} onChange={(e) => setData('email', e.target.value)} />
        <div>{errors.email}</div>
      </div>
      <div>
        <label>WhatsApp</label>
        <input value={data.whatsapp} onChange={(e) => setData('whatsapp', e.target.value)} />
        <div>{errors.whatsapp}</div>
      </div>
      <div>
        <label>Date of Birth</label>
        <input type="date" value={data.dob} onChange={(e) => setData('dob', e.target.value)} />
        <div>{errors.dob}</div>
      </div>
      <button type="submit" disabled={processing} className="btn btn-primary">
        Save
      </button>
    </form>
  )
}
