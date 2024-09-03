export const Stats = () => {
  return (
    <div className="flex col gap-5 bg-white rounded-xl p-2 pl-5 w-full">
      <div className="">
        <h1 className="text-[32px] font-bold">
          75 <span className="text-[20px] font-semibold text-gray-400 ">kg</span>
        </h1>

        <h2 className="text-[22px] font-semibold text-gray-500 ">Weight</h2>
      </div>
      <div className="">
        <h1 className="text-[32px] font-bold">6.5</h1>

        <h2 className="text-[22px] font-semibold text-gray-500 ">height</h2>
      </div>
      <div className="">
        <h1 className="text-[32px] font-bold">
          25 <span className="text-[20px] font-semibold text-gray-400 ">ys</span>
        </h1>

        <h2 className="text-[22px] font-semibold text-gray-500 ">Age</h2>
      </div>
    </div>
  )
}
