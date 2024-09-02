// resources/js/ExampleComponent.jsx
import { useState } from 'react'
import ProgressBar from 'react-bootstrap/esm/ProgressBar'

export default function Steps() {
  const [progress, setProgress] = useState(60)

  return (
    <div>
      <div className="p-10 pb-6 flex col gap-3">
        <img src="icons/walking-man.svg" className="h-[50px] w-[40px]" />
        <h1 className="text-white text[24px] font-semibold font-">Steps</h1>
      </div>
      <div className="w-full flex col span gap-2 ">
        <h1 className="text-white text-5xl font-bold">2500</h1>
        <p className="text-white text-2xl font-bold pt-2">Steps</p>
      </div>
      <div className="pt-4">
        <ProgressBar now={progress} className="bg-white" />
        <span className="text-white text-xl font-bold pt-3">{progress}% of your goals</span>
      </div>
    </div>
  )
}
