import React from 'react'
import { Link } from '@inertiajs/react'
import { cn } from '~/lib/utils'

interface TabLink {
  label: string
  href: string
  isActive: boolean
}

interface TabNavigationProps {
  tabs: TabLink[]
}

export default function TabNavigation({ tabs }: TabNavigationProps) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold mb-2">Dashboard</h2>
      <div className="flex space-x-6 border-b border-gray-300">
        {tabs.map((tab) => (
          <Link
            key={tab.label}
            href={tab.href}
            className={cn(
              ' text-sm pb-1 transition-colors',
              tab.isActive ? 'text-black font-semibold border-b-2 border-red-600' : 'text-gray-500'
            )}
          >
            {tab.label}
          </Link>
        ))}
      </div>
    </div>
  )
}
