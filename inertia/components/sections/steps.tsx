// resources/js/ExampleComponent.jsx
import { useState } from 'react'
import ProgressBar from 'react-bootstrap/esm/ProgressBar'

export default function Steps() {
  const [progress, setProgress] = useState(60)

  return (
    <div>
      <div className="p-10 pb-6 flex col gap-3">
        <img src="icons/walking-man.svg" className="h-[50px] w-[40px]" />
        <h1 className="text-white text[26px] font-semibold font-">Steps</h1>
      </div>
      <div className="pl-10 flex col gap-3">
        <h1 className="text-white text-5xl font-bold">2500</h1>
        <p className="text-white text-2xl font-bold pt-2">Steps</p>
      </div>
      <div className="pt-4 px-5">
        <ProgressBar className=" bg-white-200 flex col gap-x-2 h-3">
          <ProgressBar now={60} style={{ backgroundColor: '#0E5656' }} className="rounded-xl " />
        </ProgressBar>
        <span className="text-white text-xl font-normal pt-3">{progress}% of your goals</span>
      </div>
    </div>
  )
}
