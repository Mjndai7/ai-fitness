import { Head, Link } from '@inertiajs/react'
import AuthLayout from '~/layouts/auth'

export default function index({ activities }: { activities: PaginatedData<Activity> }) {
  return (
    <AuthLayout>
      <Head title="Activity" />

      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center my-8">
        <div className="space-y-2 ">
          <h1 className="text-5xl font-semibold">My activity</h1>
          <h3 className="text-xl">
            You can use this page to display information about your application.
          </h3>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center border-2 rounded-xl p-3 bg-white space-x-2 w-[360px]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-7 h-7"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>

            <input
              className="w-full focus:ring-0 focus:border-0 outline-none"
              placeholder="Search"
            />
          </div>

          <button className="bg-black text-white font-bold w-12 h-12 rounded-xl flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-8 h-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
              />
            </svg>
          </button>
        </div>
      </div>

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
                  <Link href={`/activity/${activity.id}`}>John Doe</Link>
                </td>
                <td>120</td>
                <td>180</td>
                <td>2023-01-01</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AuthLayout>
  )
}
