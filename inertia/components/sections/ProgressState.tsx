import React from 'react'
import PieExample from '../pie_chart-padding'
import Piesample from '../pie_chart'

export const ProgressState = () => {
  return (
    <div>
      <div className=" w-full flex content justify-between">
        <h1 className="text-[24px]">Activity</h1>
      </div>
      <div className="w-full flex content justify-between">
        <div className="">
          <Piesample />
        </div>
        <div className="">
          <ol>
            <li>apple</li>
            <li>apple</li>
            <li>apple</li>
            <li>apple</li>
          </ol>
        </div>
      </div>
    </div>
  )
}
