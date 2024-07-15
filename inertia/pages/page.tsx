import { Head, Link } from '@inertiajs/react';
import AuthLayout from '~/layouts/auth';
import { Datepicker } from 'flowbite-react';
import RadialChart from '~/components/radial_chart';
import { LiaFireAltSolid } from "react-icons/lia";
import { LiaWalkingSolid } from "react-icons/lia";
import { useState, useEffect } from 'react';
import RadialChart2 from '~/components/radial_chart2';

export default function Home(props: { user: { id: number; firstName: string } }) {
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const date = new Date();
    const options = { day: 'numeric', month: 'long' };
    const formattedDate = date.toLocaleDateString(undefined, options);
    setCurrentDate(formattedDate);
  }, []);

 {
  return (
    <AuthLayout>
      <Head title="Home" />

      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center my-8">
        <div className="space-y-2 mb-4 lg:mb-0">
          <h1 className="text-3xl font-semibold">👋 Hello {props.user.firstName},</h1>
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

      <div className="lg:grid lg:grid-cols-12 gap-4">
          <div className="col-span-9 border rounded-3xl">
            <div className="lg:grid grid-cols-3 gap-4">
              <div className="col-span-1 bg-white rounded-3xl h-[360px] bg-opacity-70 lg:grid-cols-">
                <div className="grid place-items-center h-[264px] rounded-3xl">
                  <div className="flex flex-col items-center mr-4">
                    <LiaFireAltSolid className="text-7xl mt-10" />
                    <h1 className="bottom-2 text-black font-400 text-5xl mt-10">
                      324 calories
                    </h1>
                    <div className="mt-8 w-full">
                    {/* Snake-shaped SVG path */}
                    <svg width="100%" height="50">
                      <path d="M20,25 Q40,0 60,25 T100,25 T140,25 T180,25 T220,25 T260,25 T300,25 T340,25 T380,25" stroke="#9867ff" strokeWidth="2" fill="none" />
                      {/* Second curve */}
                      {/* Dot at the end of the second curve */}
                      <circle cx="20" cy="25" r="6" fill="#9867ff" />
                    </svg>
                  </div>
                  </div>
                </div>
              </div>
              <div className="col-span-1 bg-white rounded-3xl h-[360px] bg-opacity-70" style={{backgroundColor: "#9867ff"}}>
                <div className="grid place-items-center h-[264px] w-full rounded-3xl">
                  <div className="flex flex-col items-center">
                    <LiaWalkingSolid className="text-7xl mt-10 color-white"/>
                    <h1 className="bottom-2 text-white font-400 text-5xl mt-10">
                     6, 458 steps
                    </h1>
                    <div className="mt-8 w-full flex justify-center">
                    {/* Snake-shaped SVG path */}
                    <svg width="100%" height="50">
                      {/* Main curve */}
                      <path d="M20,25 Q60,0 100,25 T200,25 T300,25 T400,25" stroke="white" strokeWidth="2" fill="none" />
                      {/* Dot at the end of the main curve */}
                      <circle cx="400" cy="25" r="6" fill="white" />
                    </svg>
                  </div>
                  </div>
                </div>
              </div>

              <div className="col-span-1 bg-white rounded-3xl h-[560px] bg-opacity-70" style={{ backgroundColor: "white" }}>
              <div className="grid place-items-center h-[264px] w-full rounded-3xl">
                <div className="flex flex-col items-center">
                  <div className="bg-white text-black p-8 rounded-3xl h-80 flex flex-col justify-between">
                    <div className="flex justify-between items-center">
                      <h1 className="text-3xl font-bold">Today</h1>
                      <h1 className="text-3xl">{currentDate}</h1>
                    </div>
                    <RadialChart2/>

                    {/* Trackers */}
                    <div className="flex justify-between mt-40">
                      <div className="flex flex-col items-center">
                      <span className="text-lg font-bold text-gray-600">F <span className="text-sm text-gray-400">-9/11g</span></span>
                          <div className="h-3 w-20 rounded-full bg-gray-300 overflow-hidden" >
                          <div className="h-full bg-green" style={{ width: '75%', backgroundColor: "#AOFD98" }}></div>
                        </div>
                      </div>
                      <div className="flex flex-col items-center">
                      <span className="text-lg font-bold text-gray-600">P <span className="text-sm text-gray-400">-15/17g</span></span>
                        <div className="h-3 w-20 rounded-full bg-gray-300 overflow-hidden" >
                          <div className="h-full bg-green" style={{ width: '55%', backgroundColor: "#AOFD98" }}></div>
                        </div>
                      </div>
                      <div className="flex flex-col items-center">
                      <span className="text-lg font-bold text-gray-600">C <span className="text-sm text-gray-400">-6/7g</span></span>
                        <div className="h-3 w-20 rounded-full bg-gray-300 overflow-hidden" >
                          <div className="h-full bg-green" style={{ width: '85%', backgroundColor: "light-green" }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            </div>
            
          
          <div className="lg:grid grid-cols-1 lg:grid-cols-12 gap-4 my-8">
            <div className="col-span-4 border rounded-3xl">
              <h1 className="text-3xl my-4">Daily Recap</h1>
              <div className="bg-white p-4 rounded-3xl space-y-6">
                <div className="flex space-x-3">
                  <div className="bg-primary-400 text-white p-2 rounded-xl w-14 h-14 flex justify-center items-center">
                    <p>54g</p>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h1 className="text-xl">Carbohydrate</h1>
                      <span>35%</span>
                    </div>

                    <div className="bg-gray-300 rounded-lg">
                      <div className="bg-gray-400 w-[35%] h-3 mt-2 rounded-lg"></div>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <div className="bg-orange-400 text-white p-2 rounded-xl w-14 h-14 flex justify-center items-center">
                    <p>15.4g</p>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h1 className="text-xl">Carbohydrate</h1>
                      <span>3%</span>
                    </div>

                    <div className="bg-gray-300 rounded-lg">
                      <div className="bg-gray-400 w-[68%] h-3 mt-2 rounded-lg"></div>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <div className="bg-lime-400 text-white p-2 rounded-xl w-14 h-14 flex justify-center items-center">
                    <p>35.4g</p>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h1 className="text-xl">Carbohydrate</h1>
                      <span>3%</span>
                    </div>

                    <div className="bg-gray-300 rounded-lg">
                      <div className="bg-gray-400 w-[68%] h-3 mt-2 rounded-lg"></div>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <div className="bg-teal-400 text-white p-2 rounded-xl w-14 h-14 flex justify-center items-center">
                    <p>35.4g</p>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h1 className="text-xl">Carbohydrate</h1>
                      <span>3%</span>
                    </div>

                    <div className="bg-gray-300 rounded-lg">
                      <div className="bg-gray-400 w-[68%] h-3 mt-2 rounded-lg"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-span-8 border rounded-3xl">
              <h1 className="text-3xl my-4">Daily Calories</h1>

              <div className="bg-white p-4 rounded-3xl space-y-4">
                <div className="bg-primary-100 rounded-3xl flex items-center justify-between">
                  <div className="bg-primary-200 text-black w-[88%] rounded-3xl p-4">
                    <div className="flex justify-between items-center">
                      <h1 className="text-2xl">Breakfast</h1>
                      <span>1500 KCal</span>
                    </div>
                    <p className="text-gray-500">cold cereal, oatmeal, milk, and fruit</p>
                  </div>

                  <Link href="/page" className="mr-4 text-black">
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
                        d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                      />
                    </svg>
                  </Link>
                </div>

                <div className="bg-lime-100 rounded-3xl flex items-center justify-between">
                  <div className="bg-lime-200 text-black w-[88%] rounded-3xl p-4">
                    <div className="flex justify-between items-center">
                      <h1 className="text-2xl">Lunch</h1>
                      <span>1500 KCal</span>
                    </div>
                    <p className="text-gray-500">cold cereal, oatmeal, milk, and fruit</p>
                  </div>

                  <Link href="/page" className="mr-4 text-black">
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
                        d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                      />
                    </svg>
                  </Link>
                </div>

                <div className="flex flex-col lg:flex-row items-center justify-between">
                  <div className="flex items-center gap-5">
                    <h2 className="text-gray-500 font-bold">Remaining</h2>{' '}
                    <div className="flex items-center gap-3 ml-5">
                      <div className="h-2 w-14 bg-orange-500 rounded-lg"></div>
                      <div className="h-2 w-6 bg-cyan-500 rounded-lg"></div>
                      <div className="h-2 w-14 bg-gray-500 rounded-lg"></div>
                    </div>
                    <h3 className="text-gray-500 font-bold">635Kcal</h3>
                  </div>

                  <button className="bg-black text-white font-bold w-12 h-12 rounded-xl flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="w-6 h-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 4.5v15m7.5-7.5h-15"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
    
        <div className="w-full col-span-3 space-y-4">
          <Datepicker
            inline
            showClearButton={false}
            showTodayButton={false}
            theme={{
              root: {
                base: 'relative',
              },
              popup: {
                root: {
                  base: 'absolute z-50 block',
                  inline: 'relative top-0 z-auto',
                  inner: 'inline-block rounded-3xl w-full bg-white p-3 shadow-lg dark:bg-gray-700',
                },
                view: {
                  base: 'w-full',
                },
              },
              views: {
                days: {
                  items: {
                    base: 'grid w-full grid-cols-7',
                    item: { selected: 'text-primary-500' },
                  },
                },
              },
            }}
          />

          <div className="col-span-3 space-y-6">
            <div className=" bg-white text-black p-8 rounded-3xl h-80">
              <h1 className="text-3xl text-center">Calories budget</h1>
              <RadialChart />
            </div>

            <div className=" bg-white text-black p-8 rounded-3xl h-36 bg-[url('https://www.mdanderson.org/content/mda/en/cancerwise/2023/10/healthy-foods-to-eat-during-cancer-treatment/jcr:content/blog/adaptiveimage.resize.1296.0.high.jpg/1696015121644.jpg')] bg-cover">
              <p className="text-3xl font-bold text-white">
                Drink 100 <br /> of water
              </p>
            </div>
          </div>
        </div>
      </div>
    </AuthLayout>
  )
}
}