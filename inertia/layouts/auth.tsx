'use client'

import type React from 'react'

import { Link, usePage } from '@inertiajs/react'
import { type PropsWithChildren, useState } from 'react'
import { BiHomeAlt2, BiDumbbell } from 'react-icons/bi'
import { MdOutlineTrackChanges, MdRestaurant } from 'react-icons/md'
import { SlCalender } from 'react-icons/sl'
import { IoSettingsOutline } from 'react-icons/io5'
import { CiLogout } from 'react-icons/ci'
import { FiChevronDown, FiChevronUp } from 'react-icons/fi'
import 'bootstrap/dist/css/bootstrap.min.css'

// Define brand color as a variable for consistency
const brandColor = '#4ade80'

export default function AuthLayout({ children }: PropsWithChildren) {
  const { url } = usePage()
  const [openMenu, setOpenMenu] = useState(false)
  const [showDiarySidebar, setShowDiarySidebar] = useState(false)

  return (
    <div className="h-full bg-white min-h-screen flex flex-col lg:flex-row">
      {/* Sidebar for large screens */}
      <div
        className={`fixed z-50 left-0 top-0 h-screen w-[300px] bg-black text-[${brandColor}] transition-transform duration-300 ease-in-out ${
          openMenu ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 lg:w-[250px] xl:w-[270px] lg:rounded-r-3xl lg:block hidden`}
      >
        <div className="flex flex-col h-screen p-4">
          <div className="w-full mx-4  flex items-center justify-between">
            <div className="flex items-center gap-2 mb-6">
              <div className=" ">
                <img
                  src="/icons/aura.png"
                  alt="MyFitnessBuddy Logo"
                  className="object-cover h-[35px] w-[45px]  "
                />
              </div>
              <div className="font-bold text:2xl text-white  tracking-tighter leading-none text-gray-900">
                MYFITNESS
                <br />
                <span className="text-[#95E792]">
                  BUDDY
                  <sup className="text-xs  ml-0.5 ">©</sup>
                </span>
              </div>
            </div>
          </div>
          <ul className="flex-grow space-y-2 text-md font-bold mt-8">
            <NavItem href="/analytics" icon={BiHomeAlt2} label="Dashboard" currentUrl={url} />
            <NavItem href="/diets" icon={MdRestaurant} label="Diet" currentUrl={url} />
            <NavItem href="/challenges" icon={BiDumbbell} label="Weight" currentUrl={url} />
            <NavItem href="/goals" icon={MdOutlineTrackChanges} label="Goals" currentUrl={url} />
            <DropdownNavItem label="Diary" currentUrl={url} />
            <NavItem href="/settings" icon={IoSettingsOutline} label="Settings" currentUrl={url} />
          </ul>
          <div>
            <Link
              href="logout"
              as="button"
              method="post"
              className="flex items-center w-[170px] p-2 ml-6 text-[#4ade80] hover:bg-white/10 rounded transition-colors duration-200"
            >
              <CiLogout className="mr-2" />
              <span>Logout</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Diary Sidebar for small screens */}
      {showDiarySidebar && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex lg:hidden">
          <div className="w-64 bg-black text-white p-4 space-y-4 ">
            <button
              onClick={() => setShowDiarySidebar(false)}
              className="text-white mb-4 hover:text-[#4ade80]"
            >
              Close
            </button>
            <Link href="/meal-logs" className="text-white block hover:text-[#4ade80] no-underline">
              Meal Logs
            </Link>
            <Link
              href="/exercise-logs"
              className="text-white block hover:text-[#4ade80] no-underline"
            >
              Exercise Logs
            </Link>
            <Link href="/plans" className="text-white block hover:text-[#4ade80] no-underline">
              Plans
            </Link>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:ml-72 pb-20 lg:pb-0">
        <main className="w-full mx-auto bg-white">{children}</main>
      </div>

      {/* Floating Bottom Nav */}
      <nav
        className={`fixed bottom-20 left-1/2 transform -translate-x-1/2 bg-black rounded-full px-6 py-3 z-40 shadow-lg transition-transform duration-300 ease-in-out flex justify-between items-center text-white w-[90%] max-w-md lg:hidden ${
          openMenu ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <BottomNavLink href="/analytics" icon={BiHomeAlt2} currentUrl={url} />
        <BottomNavLink href="/diets" icon={MdRestaurant} currentUrl={url} />
        <BottomNavLink href="/challenges" icon={BiDumbbell} currentUrl={url} />
        <BottomNavLink href="/goals" icon={MdOutlineTrackChanges} currentUrl={url} />
        <button
          onClick={() => setShowDiarySidebar(true)}
          className="flex flex-col items-center text-gray-400 hover:text-[#4ade80] transition-transform duration-300 hover:scale-110 border border-white border-opacity-20 rounded-full p-2"
        >
          <SlCalender className="w-5 h-5" />
        </button>
      </nav>
    </div>
  )
}

// Sidebar Nav Item
function NavItem({
  href,
  icon: Icon,
  label,
  currentUrl,
}: {
  href: string
  icon: React.ComponentType<{ className?: string }>
  label: string
  currentUrl: string
}) {
  const isActive = currentUrl === href
  return (
    <li>
      <Link
        href={href}
        className={`text-decoration-none flex items-center p-2 rounded transition-colors duration-200 ${
          isActive
            ? 'bg-black bg-opacity-30 text-[#4ade80]'
            : 'text-white hover:text-[#4ade80] hover:bg-gray-800'
        }`}
      >
        <Icon className="w-5 h-5 mr-3 transition-transform duration-300 group-hover:scale-110" />
        <span>{label}</span>
      </Link>
    </li>
  )
}

// Dropdown Sidebar Nav Item
function DropdownNavItem({ label, currentUrl }: { label: string; currentUrl: string }) {
  const [open, setOpen] = useState(false)

  return (
    <li className="flex flex-col">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between p-2 rounded text-white hover:text-[#4ade80] hover:bg-gray-800 transition-colors duration-300"
      >
        <div className="flex items-center">
          <SlCalender className="w-5 h-5 mr-3" />
          <span>{label}</span>
        </div>
        {open ? <FiChevronUp className="w-4 h-4" /> : <FiChevronDown className="w-4 h-4" />}
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${open ? 'max-h-40' : 'max-h-0'}`}
      >
        <ul className="pl-10 flex flex-col space-y-2 pt-2 text-white">
          <Link
            href="/meal-logs"
            className={`hover:text-[#4ade80] ${currentUrl === '/meal-logs' ? 'text-white' : 'text-white'} no-underline`}
          >
            Meal Logs
          </Link>
          <Link
            href="/exercise-logs"
            className={`hover:text-[#4ade80] ${currentUrl === '/exercise-logs' ? 'text-[#4ade80]' : 'text-white'} no-underline`}
          >
            Exercise Logs
          </Link>
          <Link
            href="/plans"
            className={`hover:text-[#4ade80] ${currentUrl === '/plans' ? 'text-[#4ade80]' : 'text-white'} no-underline`}
          >
            Plans
          </Link>
        </ul>
      </div>
    </li>
  )
}

// Bottom Nav Icon-only Link with border
function BottomNavLink({
  href,
  icon: Icon,
  currentUrl,
}: {
  href: string
  icon: React.ComponentType<{ className?: string }>
  currentUrl: string
}) {
  const isActive = currentUrl === href
  return (
    <Link
      href={href}
      className={`flex flex-col items-center justify-center text-sm transition-transform duration-300 border border-white bg-white/10 hover:bg-brand/10 border-opacity-20 rounded-full p-2 ${
        isActive ? 'text-white bg-brand border border-brand ' : 'text-gray-400 hover:text-[#4ade80]'
      } hover:scale-110`}
    >
      <Icon className="w-5 h-5" />
    </Link>
  )
}
