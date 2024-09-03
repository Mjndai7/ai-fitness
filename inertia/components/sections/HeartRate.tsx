/* eslint-disable unicorn/filename-case */
import ApexChart from '../breakchart'

export const HeartRate = () => {
  return (
    <div>
      <div className="p-10 pb-0 flex col gap-3">
        <img src="icons/heart-rate.svg" className="h-[50px] w-[40px]" />
        <h1 className="text-white text-[30px] font-semibold font-">Heart Rate</h1>
      </div>
      <div className="flex justify-center items-center ">
        <ApexChart />
      </div>
      <div className="">
        <h1>
          110 <span className="text-[30px] text-gray-500">Bpm</span>
        </h1>
      </div>
    </div>
  )
}
