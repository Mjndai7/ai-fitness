import { useState } from 'react' // Import useState to manage form state
import { Head, Link } from '@inertiajs/react'
import AuthLayout from '~/layouts/auth'

export default function index({ activities }: { activities: PaginatedData<Activity> }) {
  const [name, setName] = useState('')
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [date, setDate] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    // Add your logic to submit the form data to the backend
    // For example:
    // Inertia.post('/activities', { name, weight, height, date });
  }

  return (
    <AuthLayout>
      <Head title="Activity" />

      {/* Form for adding new activity */}
      <form onSubmit={handleSubmit} className="mb-5">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Activity Name"
            required
            className="p-2 border rounded"
          />
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="Weight"
            required
            className="p-2 border rounded"
          />
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="Height"
            required
            className="p-2 border rounded"
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="p-2 border rounded"
          />
          <button type="submit" className="bg-blue-500 text-white p-2 rounded">
            Add Activity
          </button>
        </div>
      </form>

      <div className="h-full">
        <table className="w-full border border-separate border-spacing-y-3">
          <thead className="text-left bg-primary-200">
            <tr className="[&>th:first-child]:rounded-l-2xl [&>th:last-child]:rounded-r-2xl">
              <th className="pl-6 w-20 py-5">
                <div className="flex items-center justify-between">
                  <input type="checkbox" className="w-5 h-5 rounded accent-primary-500" />
                </div>
              </th>
              <th>Name</th>
              <th>Weight</th>
              <th>Height</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {activities.data.map((activity) => (
              <tr
                key={activity.id}
                className="border-t border-primary-500 bg-white hover:bg-primary-200 rounded-3xl py-5 [&>td:first-child]:rounded-l-2xl [&>td:last-child]:rounded-r-2xl"
              >
                <td className="py-8 px-6 w-20">
                  <div className="flex items-center justify-between">
                    <input type="checkbox" className="w-5 h-5 rounded accent-primary-500" />
                  </div>
                </td>
                <td>
                  <Link href={`/activity/${activity.id}`}>{activity.name}</Link>
                </td>
                <td>{activity.weight}</td>
                <td>{activity.height}</td>
                <td>{activity.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AuthLayout>
  )
}
