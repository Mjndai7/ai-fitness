import ReactApexChart from 'react-apexcharts'

export default function RadialChart() {
  return (
    <div>
      <div id="chart">
        <ReactApexChart
          options={{
            chart: {
              height: 280,
              type: 'radialBar',
            },
            plotOptions: {
              radialBar: {
                dataLabels: {
                  name: {
                    fontSize: '22px',
                  },
                  value: {
                    fontSize: '16px',
                  },
                  total: {
                    show: true,
                    label: 'Total',
                  },
                },
              },
            },
            labels: ['Apples', 'Oranges'],
          }}
          series={[75, 35]}
          type="radialBar"
          height={280}
        />
      </div>
      <div id="html-dist"></div>
    </div>
  )
}
