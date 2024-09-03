// eslint-disable-next-line unicorn/filename-case

import Goals_1 from './Goals'
import Goals_2 from './Goals_2'
import { Goals_3 } from './Goals_3'
import { Schedule_1 } from './Schedule_1'
import { Schedule_2 } from './schedule_2'

import { Stats } from './stats'

const RightSidebar = () => {
  return (
    <div className="bg-[#F4F5F5] no-scrollbar hidden h-screen h-screen flex-col  p-4 pt-5   xl:flex w-[500px] ;">
      <div className="w-full">
        <Stats />
      </div>
      <div className="w full pt-4">
        <h1 className="text-[24px] font-semibold">Your Goals</h1>
        <div className="">
          <Goals_1 percentage={79} />
        </div>
        <div className="py-3">
          <Goals_2 percentage={60} />
        </div>
        <div className="">
          <Goals_3 percentage={74} />
        </div>
      </div>
      <div className="mt-4 bg-white text-black p-8 rounded-3xl h-36 bg-[url('https://www.mdanderson.org/content/mda/en/cancerwise/2023/10/healthy-foods-to-eat-during-cancer-treatment/jcr:content/blog/adaptiveimage.resize.1296.0.high.jpg/1696015121644.jpg')] bg-cover">
        <p className="text-3xl font-bold text-white">
          Drink 100 <br /> of water
        </p>
      </div>
      <div className="mt-4">
        <h1 className="text-[24px] font-semibold">Schedule</h1>
      </div>
      <div className="">
        <Schedule_1 />
      </div>
      <div className="mt-4">
        <Schedule_1 />
      </div>
    </div>
  )
}

export default RightSidebar
