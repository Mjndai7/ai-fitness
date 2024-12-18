import React from 'react'
import ReactApexChart from 'react-apexcharts'

class ApexChart extends React.Component {
  constructor(props) {
    super(props)

    this.state = {
      series: [
        {
          name: 'heart rate',
          data: [10, 90, 35, 76, 49, 76, 32, 91, 50],
        },
      ],
      options: {
        chart: {
          height: 150,
          type: 'line',
          zoom: {
            enabled: false,
          },
        },
        stroke: {
          curve: 'straight',
          colors: ['#FFFFFF'], // Set stroke color to white
        },
        xaxis: {
          labels: {
            show: false, // Disable x-axis labels
          },
          axisBorder: {
            show: false, // Disable x-axis border
          },
          axisTicks: {
            show: false, // Disable x-axis ticks
          },
        },
        yaxis: {
          labels: {
            show: false, // Disable y-axis labels
          },
          axisBorder: {
            show: false, // Disable y-axis border
          },
          axisTicks: {
            show: false, // Disable y-axis ticks
          },
        },
        grid: {
          show: false, // Disable grid lines
        },
      },
    }
  }

  render() {
    return (
      <div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100px',
          }}
        >
          <div style={{ width: '80%', height: '80%' }}>
            {' '}
            <ReactApexChart
              options={this.state.options}
              series={this.state.series}
              type="line"
              height={150}
            />
            <div id="html-dist"></div>{' '}
          </div>
        </div>
      </div>
    )
  }
}

export default ApexChart
