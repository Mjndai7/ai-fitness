/* eslint-disable unicorn/filename-case */

import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'

const WaterIntake = ({ percentage }) => {
  return (
    <Card className="w-full bg-blue-500">
      <CardHeader>
        <CardTitle className=" p-10 pb-6 flex col gap-3">
          <img src="icons/droplet.svg" className="h-[50px] w-[40px]" />
          <h1 className="text-white text[24px] font-semibold font-">Water</h1>
        </CardTitle>
      </CardHeader>

      <CardContent className="w-full flex justify-center items-center">
        <div style={{ width: '150px', height: '150px' }}>
          <CircularProgressbar
            value={60}
            text="1.5 Litres"
            className="ali"
            styles={buildStyles({
              pathColor: '#06b6d4ff', // Color of the progress bar
              textColor: '#06b6d4ff', // Color of the percentage text
              trailColor: '#b4f2fdff',
              textSize: '16px', // Adjust text size if needed
            })}
          />
        </div>
      </CardContent>
    </Card>
  )
}

export default WaterIntake
