import { Head } from '@inertiajs/react'
import AuthLayout from '~/layouts/auth'
import { useState, useEffect } from 'react'

import Dashboard from '~/components/health-dashboard'

export default function Home(props: { user: { id: number; firstName: string } }) {
  const [currentDate, setCurrentDate] = useState('')

  useEffect(() => {
    const date = new Date()
    const options = { day: 'numeric', month: 'short' }
    const formattedDate = date.toLocaleDateString(undefined, options)
    setCurrentDate(formattedDate)
  }, [])

  {
    return (
      <AuthLayout>
        <Head title="Home" />
        <div className="px-4 max-w-8xl mx-auto space-y-2 mb-4 lg:mb-0">
          <h1 className="text-3xl font-bold "> Welcome, {props.user.firstName}!</h1>
          <p className="text-lg text-semibold">{currentDate}</p>
        </div>
        <div className="w-full">
          <Dashboard />
        </div>
      </AuthLayout>
    )
  }
}
