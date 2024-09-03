import React from 'react'
import ProgressBar from 'react-bootstrap/ProgressBar'

const DietMenu = () => {
  return (
    <div className="p-2 bg-white rounded-xl">
      <div className="pt-3 px-4 flex justify-between bg-[#F4F5F5] rounded-xl">
        <h1 className="text-[22px] font-semibold text-[#8676FE]">Breakfast</h1>
        <p className="text-[20px] font-semibold">10.00 am</p>
      </div>
      <div className="w-full py-4 flex col gap-3">
        <img src="/icons/ovacadomeal.png" alt="" className="h-[74px] w-[74px]" />
        <div className="w-[350px]">
          <h1 className=" text-[22px] font-semibold ">Avocado Salad</h1>
          <div className="flex col gap-3">
            <h1 className=" text-[16px] font-semibold ">
              <span className="text-[#8676FE] text-[20px] "> ● </span>30% carbs
            </h1>

            <h1 className=" text-[16px] font-semibold ">
              <span className="text-[#FF844B] text-[20px] "> ● </span>50% protein
            </h1>
            <h1 className=" text-[16px] font-semibold ">
              <span className="text-[#F85C7F] text-[20px] "> ● </span>20% vitamin
            </h1>
          </div>
          <ProgressBar className=" bg-white flex col gap-x-2">
            <ProgressBar
              now={30}
              style={{ backgroundColor: '#8676FE', borderRadius: '1rem' }}
              className="rounded-2xl h-2"
            />
            <ProgressBar
              now={50}
              style={{ backgroundColor: '#FF844B', borderRadius: '1rem' }}
              className="rounded-2xl h-2"
            />
            <ProgressBar
              now={20}
              style={{ backgroundColor: '#F85C7F', borderRadius: '1rem' }}
              className="rounded-2xl h-2"
            />
          </ProgressBar>
        </div>
      </div>
      <div className="w-full  flex col gap-3">
        <img src="/icons/blueberrymeal.png" alt="" className="h-[74px] w-[74px]" />
        <div className="w-[350px]">
          <h1 className=" text-[22px] font-semibold ">Blueberry Salad</h1>
          <div className="flex col gap-3">
            <h1 className=" text-[16px] font-semibold ">
              <span className="text-[#8676FE] text-[20px] "> ● </span>30% carbs
            </h1>

            <h1 className=" text-[16px] font-semibold ">
              <span className="text-[#FF844B] text-[20px] "> ● </span>50% protein
            </h1>
            <h1 className=" text-[16px] font-semibold ">
              <span className="text-[#F85C7F] text-[20px] "> ● </span>20% vitamin
            </h1>
          </div>
          <ProgressBar className=" bg-white flex col gap-x-2">
            <ProgressBar
              now={30}
              style={{ backgroundColor: '#8676FE', borderRadius: '1rem' }}
              className="rounded-2xl h-2"
            />
            <ProgressBar
              now={50}
              style={{ backgroundColor: '#FF844B', borderRadius: '1rem' }}
              className="rounded-2xl h-2"
            />
            <ProgressBar
              now={20}
              style={{ backgroundColor: '#F85C7F', borderRadius: '1rem' }}
              className="rounded-2xl h-2"
            />
          </ProgressBar>
        </div>
      </div>
    </div>
  )
}

export default DietMenu
