import React from 'react'
import { usePage, Link } from '@inertiajs/react'
import AuthLayout from '~/layouts/auth'

const Index = () => {
  const { mealLogs, meta } = usePage().props as any

  return (
    <AuthLayout>
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Meal Logs</h1>
        {mealLogs.data.length === 0 ? (
          <p>No meal logs found.</p>
        ) : (
          <table className="w-full border">
            <thead>
              <tr>
                <th className="border p-2">Date</th>
                <th className="border p-2">Food</th>
                <th className="border p-2">Calories</th>
                <th className="border p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mealLogs.data.map((log: any) => (
                <tr key={log.id}>
                  <td className="border p-2">{log.date}</td>
                  <td className="border p-2">{log.foodName}</td>
                  <td className="border p-2">{log.calories}</td>
                  <td className="border p-2">
                    <Link href={`/meal_logs/${log.id}`} className="text-blue-500">
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="mt-4 flex gap-2 flex-wrap">
          {meta?.links.map((link: any, i: number) =>
            link.url ? (
              <Link
                key={i}
                href={link.url}
                className={`px-3 py-1 border rounded ${link.active ? 'bg-blue-500 text-white' : ''}`}
                dangerouslySetInnerHTML={{ __html: link.label }}
              />
            ) : (
              <span
                key={i}
                className="px-3 py-1 border rounded text-gray-500"
                dangerouslySetInnerHTML={{ __html: link.label }}
              />
            )
          )}
        </div>
      </div>
    </AuthLayout>
  )
}

export default Index
