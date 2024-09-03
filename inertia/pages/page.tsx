import { Head, link } from '@inertiajs/react'
import AuthLayout from '~/layouts/auth'
import { useState, useEffect } from 'react'
import RightSidebar from '~/components/sections/RightSidebar'
import ProgressBar from 'react-bootstrap/ProgressBar'
import Steps from '~/components/sections/steps'
import WaterIntake from '~/components/sections/WaterIntake'
import CaloryIntake from '~/components/sections/CaloryIntake'
import { HeartRate } from '~/components/sections/HeartRate'
import ActivityChart from '~/components/sections/ActivityChart'
import { ProgressState } from '~/components/sections/ProgressState'
import { TrainerFolder } from '~/components/sections/TrainerFolder'
import DietMenu from '~/components/sections/DietMenu'

export default function Home(props: { user: { id: number; firstName: string } }) {
  const [currentDate, setCurrentDate] = useState('')

  useEffect(() => {
    const date = new Date()
    const options = { day: 'numeric', month: 'long' }
    const formattedDate = date.toLocaleDateString(undefined, options)
    setCurrentDate(formattedDate)
  }, [])

  {
    return (
      <AuthLayout>
        <Head title="Home" />
        <div className="pl-10">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center my-5">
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
          <section className=" h-screen flex col gap-5 ">
            <div className="grid h-full w-full grid-cols-4 grid-rows-3 gap-6 item-center">
              <div className="col-span-1 row-span-1 rounded-xl  bg-[#1AB0B0]  ">
                <Steps />
              </div>
              <div className="col-span-1 row-span-1 rounded-xl bg-[#FF7443] flex  ">
                <WaterIntake percentage={70} />
              </div>
              <div className="col-span-1 row-span-1 rounded-xl bg-[#FA5A7D]">
                <CaloryIntake />
              </div>
              <div
                className="col-span-1 row-span-1 rounded-xl bg-[#8676FE]"
                style={{
                  backgroundImage: "url('/icons/topology.svg')",
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <HeartRate />
              </div>
              <div className="col-span-2 row-span-1 rounded-xl bg-[#FFFFFF]">
                <ActivityChart />
              </div>
              <div className="col-span-2 row-span-1 rounded-xl bg-[#FFFFFF]">
                <ProgressState />
              </div>
              <div className="col-span-2 row-span-1">
                <h1 className="text-[24px] font-semibold">Recomended Trainer for you</h1>
                <div className=" flex col gap-4">
                  <div className=" w-full col-span-1 row-span-1 rounded-xl bg-[#FFFFFF]">
                    <TrainerFolder
                      name="John Doe"
                      title="Fitness Specialist"
                      likes={26}
                      views={100}
                    />
                  </div>
                  <div className="w-full bg-[#FFFFFF]">
                    <TrainerFolder
                      name="Cameron Williamson"
                      title="Fitness Specialist"
                      likes={26}
                      views={100}
                    />
                  </div>
                </div>
              </div>
              <div className="col-span-2  row-span-1 ">
                <h1 className="text-[24px] font-semibold">Featured Diet Menu</h1>
                <div className="w-full rounded-xl bg-[#1AB0B0]">
                  <DietMenu />
                </div>
              </div>
            </div>
            <RightSidebar />
          </section>
        </div>
      </AuthLayout>
    )
  }
}
