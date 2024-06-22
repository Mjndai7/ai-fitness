import { Link, usePage } from '@inertiajs/react'
import { PropsWithChildren, useState } from 'react'

export default function AuthLayout({ children }: PropsWithChildren) {
  const { url } = usePage()
  const [openMenu, setOpenMenu] = useState(false)

  return (
    <div className="h-full min-h-screen flex py-4">
      <div className="bg-gradient-to-b from-green-500 via-lime-300 to-yellow-300 p-2 pl-0 rounded-r-3xl fixed left-0 top-10 bottom-10 z-50">
        <div
          className={`h-full w-16 lg:w-28 bg-gray-800 lg:flex flex-col items-center py-6 rounded-r-2xl ${openMenu ? 'block' : 'hidden'}`}
        >
          <Link href="/" className="px-4">
            <img src="/images/elloe.jpeg" className={`rounded-full size-14 lg:size-20`} />
          </Link>

          <ul className="mt-52 flex flex-col items-center gap-10 text-white">
            <li id="home" className={url === '/' ? 'text-primary-500' : 'text-white'}>
              <Link href="/">
                <svg
                  width="800px"
                  height="800px"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-11 h-11"
                >
                  <path
                    d="M22 12.2039V13.725C22 17.6258 22 19.5763 20.8284 20.7881C19.6569 22 17.7712 22 14 22H10C6.22876 22 4.34315 22 3.17157 20.7881C2 19.5763 2 17.6258 2 13.725V12.2039C2 9.91549 2 8.77128 2.5192 7.82274C3.0384 6.87421 3.98695 6.28551 5.88403 5.10813L7.88403 3.86687C9.88939 2.62229 10.8921 2 12 2C13.1079 2 14.1106 2.62229 16.116 3.86687L18.116 5.10812C20.0131 6.28551 20.9616 6.87421 21.4808 7.82274"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M15 18H9"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </Link>
            </li>

            <li id="activity" className={url === '/activity' ? 'text-primary-500' : 'text-white'}>
              <Link href="/activity">
                <svg
                  width="800px"
                  height="800px"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  stroke="currentColor"
                  className="w-11 h-11"
                >
                  <g id="Iconly/Curved/Activity">
                    <g id="Activity">
                      <path
                        id="Stroke 1"
                        d="M6.91699 14.854L9.90999 10.965L13.324 13.645L16.253 9.86499"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        id="Stroke 2"
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M19.6671 2.3501C20.7291 2.3501 21.5891 3.2101 21.5891 4.2721C21.5891 5.3331 20.7291 6.1941 19.6671 6.1941C18.6051 6.1941 17.7451 5.3331 17.7451 4.2721C17.7451 3.2101 18.6051 2.3501 19.6671 2.3501Z"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        id="Stroke 4"
                        d="M20.7555 9.26898C20.8885 10.164 20.9495 11.172 20.9495 12.303C20.9495 19.241 18.6375 21.553 11.6995 21.553C4.76246 21.553 2.44946 19.241 2.44946 12.303C2.44946 5.36598 4.76246 3.05298 11.6995 3.05298C12.8095 3.05298 13.8005 3.11198 14.6825 3.23998"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </g>
                  </g>
                </svg>
              </Link>
            </li>

            <li id="calendar" className={url === '/calendar' ? 'text-primary-500' : 'text-white'}>
              <Link href="/calendar">
                <svg
                  width="800px"
                  height="800px"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  stroke="currentColor"
                  className="w-11 h-11"
                >
                  <path
                    d="M2 12C2 8.22876 2 6.34315 3.17157 5.17157C4.34315 4 6.22876 4 10 4H14C17.7712 4 19.6569 4 20.8284 5.17157C22 6.34315 22 8.22876 22 12V14C22 17.7712 22 19.6569 20.8284 20.8284C19.6569 22 17.7712 22 14 22H10C6.22876 22 4.34315 22 3.17157 20.8284C2 19.6569 2 17.7712 2 14V12Z"
                    stroke="currentColor"
                    stroke-width="1.5"
                  />
                  <path
                    d="M7 4V2.5"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                  />
                  <path
                    d="M17 4V2.5"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                  />
                  <path
                    d="M2.5 9H21.5"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                  />
                  <path
                    d="M18 17C18 17.5523 17.5523 18 17 18C16.4477 18 16 17.5523 16 17C16 16.4477 16.4477 16 17 16C17.5523 16 18 16.4477 18 17Z"
                    fill="currentColor"
                  />
                  <path
                    d="M18 13C18 13.5523 17.5523 14 17 14C16.4477 14 16 13.5523 16 13C16 12.4477 16.4477 12 17 12C17.5523 12 18 12.4477 18 13Z"
                    fill="currentColor"
                  />
                  <path
                    d="M13 17C13 17.5523 12.5523 18 12 18C11.4477 18 11 17.5523 11 17C11 16.4477 11.4477 16 12 16C12.5523 16 13 16.4477 13 17Z"
                    fill="currentColor"
                  />
                  <path
                    d="M13 13C13 13.5523 12.5523 14 12 14C11.4477 14 11 13.5523 11 13C11 12.4477 11.4477 12 12 12C12.5523 12 13 12.4477 13 13Z"
                    fill="currentColor"
                  />
                  <path
                    d="M8 17C8 17.5523 7.55228 18 7 18C6.44772 18 6 17.5523 6 17C6 16.4477 6.44772 16 7 16C7.55228 16 8 16.4477 8 17Z"
                    fill="currentColor"
                  />
                  <path
                    d="M8 13C8 13.5523 7.55228 14 7 14C6.44772 14 6 13.5523 6 13C6 12.4477 6.44772 12 7 12C7.55228 12 8 12.4477 8 13Z"
                    fill="currentColor"
                  />
                </svg>
              </Link>
            </li>

            {/* <li id="weight" className={url === '/weight' ? 'text-primary-500' : 'text-white'}>
              <Link href="/weight">
                <svg
                  width="800px"
                  height="800px"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  stroke="currentColor"
                  className="w-11 h-11"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M17.4161 6.25006C17.4438 6.25009 17.4718 6.25012 17.5 6.25012C17.5282 6.25012 17.5562 6.25009 17.5839 6.25006C17.9647 6.24965 18.2932 6.24931 18.5823 6.32678C19.3588 6.53483 19.9653 7.14132 20.1733 7.91777L19.4714 8.10585L20.1733 7.91777C20.2508 8.20692 20.2505 8.53545 20.2501 8.91624C20.25 8.94392 20.25 8.97188 20.25 9.00012V9.26133C21.6516 9.38764 22.75 10.5656 22.75 12.0001C22.75 13.4346 21.6516 14.6126 20.25 14.7389V15.0001C20.25 15.0284 20.25 15.0563 20.2501 15.084C20.2505 15.4648 20.2508 15.7933 20.1733 16.0825C19.9653 16.8589 19.3588 17.4654 18.5823 17.6735C18.2932 17.7509 17.9647 17.7506 17.5839 17.7502C17.5562 17.7501 17.5282 17.7501 17.5 17.7501C17.4718 17.7501 17.4438 17.7501 17.4161 17.7502C17.0353 17.7506 16.7068 17.7509 16.4177 17.6735C15.6412 17.4654 15.0347 16.8589 14.8267 16.0825C14.7492 15.7933 14.7495 15.4648 14.7499 15.084C14.75 15.0563 14.75 15.0284 14.75 15.0001V12.7501H9.25V15.0001C9.25 15.0284 9.25003 15.0563 9.25006 15.084C9.25046 15.4648 9.25081 15.7933 9.17333 16.0825C8.96528 16.8589 8.3588 17.4654 7.58234 17.6735C7.2932 17.7509 6.96467 17.7506 6.58388 17.7502C6.5562 17.7501 6.52824 17.7501 6.5 17.7501C6.47176 17.7501 6.4438 17.7501 6.41612 17.7502C6.03533 17.7506 5.7068 17.7509 5.41766 17.6735C4.6412 17.4654 4.03472 16.8589 3.82667 16.0825C3.74919 15.7933 3.74954 15.4648 3.74994 15.084C3.74997 15.0563 3.75 15.0284 3.75 15.0001V14.7389C2.34837 14.6126 1.25 13.4346 1.25 12.0001C1.25 10.5656 2.34837 9.38764 3.75 9.26133V9.00012C3.75 8.97188 3.74997 8.94392 3.74994 8.91623C3.74954 8.53544 3.74919 8.20692 3.82667 7.91777C4.03472 7.14132 4.6412 6.53483 5.41766 6.32678C5.7068 6.24931 6.03533 6.24966 6.41612 6.25006C6.4438 6.25009 6.47176 6.25012 6.5 6.25012C6.52824 6.25012 6.5562 6.25009 6.58388 6.25006C6.96467 6.24966 7.2932 6.24931 7.58234 6.32678C8.3588 6.53483 8.96528 7.14132 9.17333 7.91777C9.25081 8.20692 9.25046 8.53544 9.25006 8.91623C9.25003 8.94392 9.25 8.97188 9.25 9.00012V11.2501H14.75V9.00012C14.75 8.97188 14.75 8.94392 14.7499 8.91623C14.7495 8.53544 14.7492 8.20692 14.8267 7.91777C15.0347 7.14132 15.6412 6.53483 16.4177 6.32678C16.7068 6.24931 17.0353 6.24965 17.4161 6.25006ZM3.75 10.7751C3.17944 10.8909 2.75 11.3954 2.75 12.0001C2.75 12.6049 3.17944 13.1093 3.75 13.2251V10.7751ZM20.25 13.2251C20.8206 13.1093 21.25 12.6049 21.25 12.0001C21.25 11.3954 20.8206 10.8909 20.25 10.7751V13.2251ZM17.5 7.75012C16.9867 7.75012 16.8772 7.75656 16.8059 7.77567C16.5471 7.84502 16.3449 8.04718 16.2756 8.306L15.5511 8.11189L16.2756 8.306C16.2564 8.37734 16.25 8.48684 16.25 9.00012V15.0001C16.25 15.5134 16.2564 15.6229 16.2756 15.6942C16.3449 15.9531 16.5471 16.1552 16.8059 16.2246C16.8772 16.2437 16.9867 16.2501 17.5 16.2501C18.0133 16.2501 18.1228 16.2437 18.1941 16.2246C18.4529 16.1552 18.6551 15.9531 18.7244 15.6942C18.7436 15.6229 18.75 15.5134 18.75 15.0001V9.00012C18.75 8.48684 18.7436 8.37734 18.7244 8.306C18.6551 8.04718 18.4529 7.84502 18.1941 7.77567C18.1228 7.75656 18.0133 7.75012 17.5 7.75012ZM6.5 7.75012C5.98673 7.75012 5.87722 7.75656 5.80589 7.77567C5.54707 7.84502 5.34491 8.04718 5.27556 8.306L5.27556 8.306C5.25644 8.37734 5.25 8.48684 5.25 9.00012L5.25 15.0001C5.25 15.5134 5.25644 15.6229 5.27556 15.6942C5.34491 15.9531 5.54707 16.1552 5.80589 16.2246L5.61177 16.949L5.80589 16.2246C5.87722 16.2437 5.98673 16.2501 6.5 16.2501C7.01327 16.2501 7.12278 16.2437 7.19411 16.2246L7.38823 16.949L7.19411 16.2246C7.45293 16.1552 7.65509 15.9531 7.72444 15.6942C7.74356 15.6229 7.75 15.5134 7.75 15.0001V9.00012C7.75 8.48685 7.74356 8.37734 7.72444 8.306C7.65509 8.04718 7.45293 7.84502 7.19411 7.77567C7.12278 7.75656 7.01327 7.75012 6.5 7.75012Z"
                    fill="currentColor"
                  />
                </svg>
              </Link>
            </li> */}

            {/* <li id="messages" className={url === '/messages' ? 'text-primary-500' : 'text-white'}>
              <Link href="/messages">
                <svg
                  width="800px"
                  height="800px"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  stroke="currentColor"
                  className="w-11 h-11"
                >
                  <path
                    d="M22 10V13C22 17 20 19 16 19H15.5C15.19 19 14.89 19.15 14.7 19.4L13.2 21.4C12.54 22.28 11.46 22.28 10.8 21.4L9.3 19.4C9.14 19.18 8.77 19 8.5 19H8C4 19 2 18 2 13V8C2 4 4 2 8 2H14"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-miterlimit="10"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M19.5 7C20.8807 7 22 5.88071 22 4.5C22 3.11929 20.8807 2 19.5 2C18.1193 2 17 3.11929 17 4.5C17 5.88071 18.1193 7 19.5 7Z"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M15.9965 11H16.0054"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M11.9955 11H12.0045"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M7.99451 11H8.00349"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </Link>
            </li> */}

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
              <svg
                width="800px"
                height="800px"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                stroke="currentColor"
                className="size-11"
              >
                <path
                  d="M8.90002 7.55999C9.21002 3.95999 11.06 2.48999 15.11 2.48999H15.24C19.71 2.48999 21.5 4.27999 21.5 8.74999V15.27C21.5 19.74 19.71 21.53 15.24 21.53H15.11C11.09 21.53 9.24002 20.08 8.91002 16.54"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M15 12H3.62"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M5.85 8.6499L2.5 11.9999L5.85 15.3499"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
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
