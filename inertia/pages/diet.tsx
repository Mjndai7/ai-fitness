import { Head } from '@inertiajs/react'
import AuthLayout from '~/layouts/auth'
import { useState, useEffect } from 'react'
import DietMealOfTheDay from '~/components/diets/DietMealOfTheDay'
import DietTypes from '~/components/diets/DietTypes'
import RightSidebar from '~/components/sections/RightSidebar'
import CaloryIntake from '~/components/sections/CaloryIntake'
import WaterIntake from '~/components/sections/WaterIntake'
import DietMenu from '~/components/sections/DietMenu'
import { Button } from '@mui/material'

export default function Diet(props: { user: { id: number; firstName: string } }) {
  const [currentDate, setCurrentDate] = useState('')

  useEffect(() => {
    const date = new Date()
    const options = { day: 'numeric', month: 'long' }
    const formattedDate = date.toLocaleDateString(undefined, options)
    setCurrentDate(formattedDate)
  }, [])

  return (
    <AuthLayout>
      <Head title="diet" />

      <div className="col-span-4 row-span-1 rounded-xl  p-5 ">
        <div className="space-y-2 mb-4 lg:mb-0">
          <h1 className="text-3xl font-semibold">
            🍽️ Welcome to Your Diet Dashboard, {props.user.firstName}!
          </h1>
          <p className="text-lg">Today is {currentDate}</p>
        </div>
      </div>
      <section className=" h-screen flex col gap-5 ">
        <div className=""></div>
        <div className="grid h-full w-full grid-cols-4 grid-rows-3 gap-6 item-center">
          <div className="col-span-1 row-span-1 rounded-xl bg-[#FF7443] flex  ">
            <WaterIntake percentage={70} />
          </div>
          <div className="col-span-1 row-span-1 rounded-xl bg-[#FA5A7D]">
            <CaloryIntake />
          </div>
          <div
            className="col-span-2 row-span-1 rounded-xl p-3 pt-0 pb-5"
            style={{
              backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.8)), url(https://img.freepik.com/free-photo/classic-greek-salad-fresh-vegetables-cucumber-tomato-sweet-pepper-lettuce-red-onion-feta-cheese-olives-with-olive-oil-healthy-food-top-view_1150-44957.jpg?uid=R54941212&ga=GA1.2.1469073921.1694071789&semt=ais_hybrid)`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <DietMealOfTheDay />
          </div>
          <div className="col-span-2  row-span-1 ">
            <div className="w-full rounded-xl bg-[#1AB0B0]">
              <DietMenu />
            </div>
          </div>
          <div className="col-span-2 row-span-1 rounded-xl bg-[#FA5A7D] "></div>
          <div className="col-span-4 row-span-1 rounded-xl mt-4 ">
            <div className="flex justify-between ">
              <div className="">
                <h1 className="text-[28px] font-semibold mb-4">
                  what are we Having <span className="font-bold text-orange-400">Today?</span>
                </h1>
              </div>
              <div className="">
                {/*<Button variant="outlined" className="">
                  prepare
                </Button>*/}
              </div>
            </div>

            <DietTypes />
          </div>
        </div>
        <RightSidebar />
      </section>
    </AuthLayout>
  )
}
