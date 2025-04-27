'use client'

import type React from 'react'
import { Link } from '@inertiajs/react'
import { cn } from '~/lib/utils'
import { motion } from 'framer-motion'
import { ChevronRight, LayoutDashboard } from 'lucide-react'

interface TabLink {
  label: string
  href: string
  isActive: boolean
  icon?: React.ElementType
}

interface TabNavigationProps {
  tabs: TabLink[]
  title?: string
}

export default function TabNavigation({ tabs, title = 'Dashboard' }: TabNavigationProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 ">
        <LayoutDashboard className="h-5 w-5 text-gray-700" />
        <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
      </div>

      <div className="relative flex space-x-1 border-b border-gray-200 pb-px">
        {tabs.map((tab) => {
          const Icon = tab.icon

          return (
            <Link
              key={tab.label}
              href={tab.href}
              className={cn(
                'group relative flex items-center gap-2 rounded-t-lg px-4 py-3 text-sm font-medium transition-colors',
                tab.isActive
                  ? 'bg-white text-primary'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
              )}
            >
              {Icon && <Icon className="h-4 w-4" />}
              <span>{tab.label}</span>

              {tab.isActive && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                  layoutId="activeTab"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                />
              )}
            </Link>
          )
        })}
      </div>

      <div className="mt-1 flex items-center gap-1 text-xs text-gray-500">
        <span>You are here:</span>
        <div className="flex items-center">
          <span>Dashboard</span>
          <ChevronRight className="h-3 w-3" />
          <span className="font-medium text-gray-700">
            {tabs.find((tab) => tab.isActive)?.label || tabs[0]?.label}
          </span>
        </div>
      </div>
    </div>
  )
}
