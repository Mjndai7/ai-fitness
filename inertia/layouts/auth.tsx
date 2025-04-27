import { Link, usePage } from '@inertiajs/react'
import { PropsWithChildren, useState } from 'react'
import { BiHomeAlt2 } from 'react-icons/bi'
import { MdOutlineTrackChanges } from 'react-icons/md'
import { BiDumbbell } from 'react-icons/bi'
import { SlCalender } from 'react-icons/sl'
import { IoSettingsOutline } from 'react-icons/io5'
import { CiLogout } from 'react-icons/ci'
import 'bootstrap/dist/css/bootstrap.min.css'

export default function AuthLayout({ children }: PropsWithChildren) {
  const { url } = usePage()

  const [openMenu, setOpenMenu] = useState(false)

  return (
    <div className="h-full bg-[#e0eaf5] min-h-screen flex">
      {/* Sidebar */}
      <div
        className={`fixed z-50 left-0 top-0 h-screen w-[330px] bg-[#0d2137] text-[#ff8e28] transition-transform duration-300 ease-in-out ${
          openMenu ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 lg:w-[250px] xl:w-[270px] lg:rounded-r-3xl`}
      >
        <div className="flex flex-col h-screen p-4">
          <div className="mb-8 mt-4 hidden lg:flex col gap-2 items-center border-gray-500">
            <img src="/icons/logo.svg" alt="Logo" className="w-10 h-10" />
            <h5 className="text-white">MyfitnessBuddy</h5>
          </div>
          <ul className="flex-grow space-y-4 font-bold">
            <NavItem href="/dashboard" icon={BiHomeAlt2} label="Dashboard" currentUrl={url} />
            <NavItem href="/diets" icon={MdOutlineTrackChanges} label="Diet" currentUrl={url} />
            <NavItem href="/calendar" icon={SlCalender} label="Calendar" currentUrl={url} />
            <NavItem href="/challenges" icon={BiDumbbell} label="Weight" currentUrl={url} />
            <NavItem href="/settings" icon={IoSettingsOutline} label="Settings" currentUrl={url} />
          </ul>
          <div className="">
            <Link
              href="logout"
              as="button"
              method="post"
              className="flex items-center w-full p-2 ml-6 text-orange-500 hover:bg-red-100 rounded transition-colors duration-200"
            >
              <CiLogout className="mr-2" />
              <span>Logout</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 lg:ml-72">
        <header className="bg-white shadow-sm p-4 flex justify-between items-center lg:hidden">
          <img src="/icons/logo.svg" alt="Logo" className="w-10" />
          <button
            className="text-gray-600 focus:outline-none"
            onClick={() => setOpenMenu(!openMenu)}
          >
            {openMenu ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </header>

        <main className="w-full mx-auto">{children}</main>
      </div>
    </div>
  )
}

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
            ? 'bg-[#e0eaf5 ] text-[#ff8e28]'
            : 'text-white hover:text-[#ff8e28] hover:bg-gray-200 hover:bg-opacity-20'
        }`}
      >
        <Icon className="w-5 h-5 mr-3" />
        <span>{label}</span>
      </Link>
    </li>
  )
}
