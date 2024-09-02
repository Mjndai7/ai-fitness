/* eslint-disable unicorn/filename-case */
const WaterIntake = () => {
  return (
    <div>
      <div className="p-10 pb-6 flex col gap-3">
        <img src="icons/droplet.svg" className="h-[50px] w-[40px]" />
        <h1 className="text-white text[24px] font-semibold font-">Water</h1>
      </div>
      <div className="w-full flex col span gap-2 ">
        <h1 className="text-white text-5xl font-bold">2500</h1>
        <p className="text-white text-2xl font-bold pt-2">Steps</p>
      </div>
    </div>
  )
}

export default WaterIntake
