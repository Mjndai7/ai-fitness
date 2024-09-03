// eslint-disable-next-line @typescript-eslint/naming-convention

import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'

// eslint-disable-next-line @typescript-eslint/naming-convention
const Goals_2 = ({ percentage }) => (
  <div className="p-3 bg-white flex justify-between items-center rounded-xl">
    <div className="flex gap-3 items-center">
      <img src="/icons/sleepingbaby.svg" className="h-[50px] w-[50px]" />
      <div>
        <h3 className="text-[22px] font-semibold">Sleeping</h3>
        <p className="text-gray-500">50hr/60hrs</p>
      </div>
    </div>
    <div style={{ width: '60px', height: '60px' }}>
      <CircularProgressbar
        value={percentage}
        text={`${percentage}%`}
        styles={buildStyles({
          pathColor: '#8676FE', // Color of the progress bar
          textColor: '#8676FE', // Color of the percentage text
          trailColor: '#d6d6d6',
        })}
      />
    </div>
  </div>
)

export default Goals_2
