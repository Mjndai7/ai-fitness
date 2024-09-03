import React from 'react'
import PieExample from '../pie_chart-padding'
import Piesample from '../pie_chart'

export const ProgressState = () => {
  const FitnessTable = () => {
    const data = [
      { activity: 'Cardio', hours: '30hrs' },
      { activity: 'Stretching', hours: '40hrs' },
      { activity: 'Treadmill', hours: '30hrs' },
      { activity: 'Strength', hours: '20hrs' },
    ]
  }
  return (
    <div className="p-4">
      <div className=" w-full flex content justify-between">
        <h1 className="text-[24px]">Progress</h1>
      </div>
      <div className="w-full flex col gap-5">
        <div className="h-[180px] w-[200px]">
          <Piesample />
        </div>
        <div className="w-[250px]">
          <div className="flex justify-between ">
            <div className="">
              <span className="text-[#1AB0B0] "> ●</span>
              <span className="font-[30px] font-semibold"> Cardio</span>
            </div>
            <div className=" font-[24px] text-gray-400">30hrs</div>
          </div>
          <div className="flex justify-between pt-4">
            <div className="">
              <span className="text-[#F85C7F]"> ●</span>{' '}
              <span className="font-[30px] font-semibold"> Treadmil</span>
            </div>
            <div className=" font-[24px] text-gray-400">30hrs</div>
          </div>
          <div className="flex justify-between pt-4">
            <div className="">
              <span className="text-[#FF844B]"> ●</span>
              <span className="font-[30px] font-semibold"> Stretching</span>
            </div>
            <div className=" font-[24px] text-gray-400">30hrs</div>
          </div>
          <div className="flex justify-between pt-4">
            <div className="">
              <span className="text-[#8676FE]"> ●</span>{' '}
              <span className="font-[30px] font-semibold"> Strength</span>
            </div>
            <div className=" font-[24px] text-gray-400">30hrs</div>
          </div>
        </div>
      </div>
    </div>
  )
}
