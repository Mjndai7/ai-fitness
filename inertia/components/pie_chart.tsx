import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Doughnut } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend)

import React from 'react'

const DoughnutChart = () => {
  const data = {
    datasets: [
      {
        label: 'Banks',
        data: [30, 10, 30, 40],
        backgroundColor: ['#1AB0B0', '#F85C7F', '#FF844B', '#8676FE'],
      },
    ],
    labels: ['Cardio', 'Stretching', 'Treadmil', 'weightt lifting'],
  }
  return (
    <Doughnut
      data={data}
      options={{
        cutout: '60%',
        plugins: {
          legend: {
            display: false,
          },
        },
      }}
    />
  )
}

export default DoughnutChart
