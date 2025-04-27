import React from 'react'
import { User } from '~/types/user'
import Form from '~/components/Exercise/form'

interface EditUserPageProps {
  user: User
}

export default function EditUserPage({ user }: EditUserPageProps) {
  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Edit Profile</h1>
      <Form user={user} />
    </div>
  )
}
