// eslint-disable-next-line unicorn/filename-case
import { PureComponent } from 'react'
import { BarChart, Bar, ResponsiveContainer } from 'recharts'

const data = [
  {
    name: 'Mon',
    uv: 4000,
    pv: 2400,
    amt: 2400,
  },
  {
    name: 'Tue',
    uv: 3000,
    pv: 1398,
    amt: 2210,
  },
  {
    name: 'Wed',
    uv: 2000,
    pv: 9800,
    amt: 2290,
  },
  {
    name: 'Thur',
    uv: 2780,
    pv: 3908,
    amt: 2000,
  },
  {
    name: 'Fri',
    uv: 1890,
    pv: 4800,
    amt: 2181,
  },
  {
    name: 'Sat',
    uv: 2390,
    pv: 3800,
    amt: 2500,
  },
  {
    name: 'Sun',
    uv: 3490,
    pv: 4300,
    amt: 2100,
  },
]

export default class ActivityChart extends PureComponent {
  static demoUrl = 'https://codesandbox.io/p/sandbox/tiny-bar-chart-xzyy8g'

  render() {
    return (
      <>
        <div
          className="py-3
        pt-3 pb-2 flex content justify-between"
        >
          <h1 className="text-[24px]">Activity</h1>
        </div>
        <ResponsiveContainer width="95%" height="70%">
          <BarChart width={150} height={20} data={data}>
            <Bar dataKey="uv" fill="#E8F1FD" radius={10} />
          </BarChart>
        </ResponsiveContainer>
      </>
    )
  }
}
