import { Link, usePage } from '@inertiajs/react'
import { PropsWithChildren, useState } from 'react'
import { BiHomeAlt2 } from 'react-icons/bi'
import { MdOutlineTrackChanges } from 'react-icons/md'
import { BiDumbbell } from 'react-icons/bi'
import { SlCalender } from 'react-icons/sl'
import { PiCrownSimpleDuotone } from 'react-icons/pi'
import { FaHeartbeat } from 'react-icons/fa'
import { RxCountdownTimer } from 'react-icons/rx'
import { CiLogout } from 'react-icons/ci'
import { AiOutlineMessage } from 'react-icons/ai'
import { CiSearch } from 'react-icons/ci'
import { IoSettingsOutline } from 'react-icons/io5'
import 'bootstrap/dist/css/bootstrap.min.css'

export default function AuthLayout({ children }: PropsWithChildren) {
  const { url } = usePage()
  const [openMenu, setOpenMenu] = useState(false)
  console.log(url)

  return (
    <div className="h-full bg-[#FAFAFA] min-h-screen flex">
      <div className="sticky left-0 top-0 flex h-screen w-fit flex-col  justify-between border-r border-gray-200  bg-gray-300 pt-8 text-white max-md:hidden sm:p-4 ">
        <div
          className={`h-full w-16 lg:w-18 bg-gray-300 lg:flex flex-col items-center py-6 rounded ${openMenu ? 'block' : 'hidden'}`}
        >
          <Link href="/" className="px-5">
            <img src="/images/elloe.jpeg" className="rounded-full w-30 sm:w-10" alt="Elloe" />
          </Link>

          <ul className="mt-10 flex flex-col items-center gap-10 text-white">
            <li id="home" className={url === '/' ? 'text-primary-500' : 'text-white'}>
              <Link href="/">
                <BiHomeAlt2 />
              </Link>
            </li>

            <li id="Diet" className={url === '/diet' ? 'text-primary-500' : 'text-white'}>
              <Link href="/diet">
                <MdOutlineTrackChanges />
              </Link>
            </li>

            <li id="calendar" className={url === '/calendar' ? 'text-primary-500' : 'text-white'}>
              <Link href="/calendar">
                <SlCalender />
              </Link>
            </li>

            <li id="weight" className={url === '/weight' ? 'text-primary-500' : 'text-white'}>
              <Link href="/weight">
                <BiDumbbell />
              </Link>
            </li>

           {/*
           <li id="weight" className={url === '/weight' ? 'text-primary-500' : 'text-white'}>
              <Link href="/weight">
                <PiCrownSimpleDuotone />
              </Link>
            </li>

            <li id="weight" className={url === '/weight' ? 'text-primary-500' : 'text-white'}>
              <Link href="/weight">
                <FaHeartbeat />
              </Link>
            </li>

            <li id="weight" className={url === '/weight' ? 'text-primary-500' : 'text-white'}>
              <Link href="/weight">
                <RxCountdownTimer />
              </Link>
            </li>

            <li id="weight" className={url === '/weight' ? 'text-primary-500' : 'text-white'}>
              <Link href="/messages">
                <AiOutlineMessage />
              </Link>
            </li>

            <li id="weight" className={url === '/weight' ? 'text-primary-500' : 'text-white'}>
              <Link href="/settings">
                <IoSettingsOutline />
              </Link>
            </li>

            <li id="weight" className={url === '/weight' ? 'text-primary-500' : 'text-white'}>
              <Link href="/weight">
                <CiSearch />
              </Link>
            </li>
           */} 

            <li id="weight" className={url === '/weight' ? 'text-primary-500' : 'text-white'}>
              <Link href="/settings">
                <IoSettingsOutline />
              </Link>
            </li>

            {/* <li
              id="settings"
              className={url.startsWith('/settings') ? 'text-primary-500' : 'text-white'}
            >
              <Link href="/settings">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                  <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                  <g id="SVGRepo_iconCarrier">
                    {' '}
                    <path
                      d="M7.84308 20.1979C9.8718 21.3993 10.8862 22 12 22C13.1138 22 14.1282 21.3993 16.1569 20.1979L16.8431 19.7915C18.8718 18.5901 19.8862 17.9894 20.4431 17C21 16.0106 21 14.8092 21 12.4063M20.8147 8C20.7326 7.62759 20.6141 7.3038 20.4431 7C19.8862 6.01057 18.8718 5.40987 16.8431 4.20846L16.1569 3.80211C14.1282 2.6007 13.1138 2 12 2C10.8862 2 9.8718 2.6007 7.84308 3.80211L7.15692 4.20846C5.1282 5.40987 4.11384 6.01057 3.55692 7C3 7.98943 3 9.19084 3 11.5937V12.4063C3 14.8092 3 16.0106 3.55692 17C3.78326 17.4021 4.08516 17.74 4.5 18.0802"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                    ></path>{' '}
                    <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.5"></circle>{' '}
                  </g>
                </svg>
              </Link>
            </li> */}

            {/* <li
              id="subscriptions"
              className={url === '/subscriptions' ? 'text-primary-500' : 'text-white'}
            >
              <Link href="/subscriptions">
                <svg viewBox="-0.5 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                  <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                  <g id="SVGRepo_iconCarrier">
                    {' '}
                    <path
                      d="M12.7003 17.1099V18.22C12.7003 18.308 12.6829 18.395 12.6492 18.4763C12.6156 18.5576 12.5662 18.6316 12.504 18.6938C12.4418 18.7561 12.3679 18.8052 12.2867 18.8389C12.2054 18.8725 12.1182 18.8899 12.0302 18.8899C11.9423 18.8899 11.8551 18.8725 11.7738 18.8389C11.6925 18.8052 11.6187 18.7561 11.5565 18.6938C11.4943 18.6316 11.4449 18.5576 11.4113 18.4763C11.3776 18.395 11.3602 18.308 11.3602 18.22V17.0801C10.9165 17.0072 10.4917 16.8468 10.1106 16.6082C9.72943 16.3695 9.39958 16.0573 9.14023 15.6899C9.04577 15.57 8.99311 15.4226 8.99023 15.27C8.99148 15.1842 9.00997 15.0995 9.04459 15.021C9.0792 14.9425 9.12927 14.8718 9.19177 14.813C9.25428 14.7542 9.32794 14.7087 9.40842 14.679C9.4889 14.6492 9.57455 14.6359 9.66025 14.6399C9.74504 14.6401 9.82883 14.6582 9.90631 14.6926C9.98379 14.7271 10.0532 14.7773 10.1102 14.8401C10.4326 15.2576 10.8657 15.5763 11.3602 15.76V13.21C10.0302 12.69 9.36023 11.9099 9.36023 10.8999C9.38027 10.3592 9.5928 9.84343 9.9595 9.44556C10.3262 9.04769 10.8229 8.79397 11.3602 8.72998V7.62988C11.3602 7.5419 11.3776 7.45482 11.4113 7.37354C11.4449 7.29225 11.4943 7.21847 11.5565 7.15625C11.6187 7.09403 11.6925 7.04466 11.7738 7.01099C11.8551 6.97732 11.9423 6.95996 12.0302 6.95996C12.1182 6.95996 12.2054 6.97732 12.2867 7.01099C12.3679 7.04466 12.4418 7.09403 12.504 7.15625C12.5662 7.21847 12.6156 7.29225 12.6492 7.37354C12.6829 7.45482 12.7003 7.5419 12.7003 7.62988V8.71997C13.0724 8.77828 13.4289 8.91103 13.7485 9.11035C14.0681 9.30967 14.3442 9.57137 14.5602 9.87988C14.6555 9.99235 14.7117 10.1329 14.7202 10.28C14.7229 10.3662 14.7084 10.4519 14.6776 10.5325C14.6467 10.613 14.6002 10.6867 14.5406 10.749C14.481 10.8114 14.4096 10.8613 14.3306 10.8958C14.2516 10.9303 14.1665 10.9487 14.0802 10.95C13.99 10.9475 13.9013 10.9257 13.8202 10.886C13.7391 10.8463 13.6675 10.7897 13.6102 10.72C13.3718 10.4221 13.0575 10.1942 12.7003 10.0601V12.3101L12.9503 12.4099C14.2203 12.9099 15.0103 13.63 15.0103 14.77C14.9954 15.3808 14.7481 15.9629 14.3189 16.3977C13.8897 16.8325 13.3108 17.0871 12.7003 17.1099ZM11.3602 11.73V10.0999C11.1988 10.1584 11.0599 10.2662 10.963 10.408C10.8662 10.5497 10.8162 10.7183 10.8203 10.8899C10.8173 11.0676 10.8669 11.2424 10.963 11.3918C11.0591 11.5413 11.1973 11.6589 11.3602 11.73ZM13.5502 14.8C13.5502 14.32 13.2203 14.03 12.7003 13.8V15.8C12.9387 15.7639 13.1561 15.6427 13.3123 15.459C13.4685 15.2752 13.553 15.0412 13.5502 14.8Z"
                      fill="currentColor"
                    ></path>{' '}
                    <path
                      d="M18 3.96997H6C4.93913 3.96997 3.92172 4.39146 3.17157 5.1416C2.42142 5.89175 2 6.9091 2 7.96997V17.97C2 19.0308 2.42142 20.0482 3.17157 20.7983C3.92172 21.5485 4.93913 21.97 6 21.97H18C19.0609 21.97 20.0783 21.5485 20.8284 20.7983C21.5786 20.0482 22 19.0308 22 17.97V7.96997C22 6.9091 21.5786 5.89175 20.8284 5.1416C20.0783 4.39146 19.0609 3.96997 18 3.96997Z"
                      stroke="currentColor"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></path>{' '}
                  </g>
                </svg>
              </Link>
            </li> */}
          </ul>

          <ul className="flex flex-col items-center gap-2">
            <Link
              href="logout"
              as="button"
              method="post"
              className="text-xl font-bold absolute bottom-12 text-red-500"
            >
              <CiLogout />
            </Link>
          </ul>
        </div>
      </div>

      <div className="flex-1 p-4 overflow-y-scroll lg:pl-36">
        <button
          className="lg:hidden fixed right-3 text-black font-bold size-12 rounded-xl flex items-center justify-center"
          onClick={() => setOpenMenu(!openMenu)}
        >
          {openMenu ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-11 text-red-500"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-10"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
              />
            </svg>
          )}
        </button>

        {children}
      </div>
    </div>
  )
}
