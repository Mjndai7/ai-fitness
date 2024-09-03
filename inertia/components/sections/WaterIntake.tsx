/* eslint-disable unicorn/filename-case */
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
const WaterIntake = ({ percentage }) => {
  return (
    <div className="w-full">
      <div className=" p-10 pb-6 flex col gap-3">
        <img src="icons/droplet.svg" className="h-[50px] w-[40px]" />
        <h1 className="text-white text[24px] font-semibold font-">Water</h1>
      </div>
      <div className="w-full flex justify-center items-center">
        <div style={{ width: '150px', height: '150px' }}>
          <CircularProgressbar
            value={percentage}
            text="1.5 Litres"
            styles={buildStyles({
              pathColor: '#FFFFFF', // Color of the progress bar
              textColor: '#FFFFFF', // Color of the percentage text
              trailColor: '#d6d6d6',
            })}
          />
        </div>
      </div>
    </div>
  )
}

export default WaterIntake
