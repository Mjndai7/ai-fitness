import ReactApexChart from 'react-apexcharts'

export default function LineChart({ className }: { className?: string }) {
  return (
    <ReactApexChart
      options={{
        dataLabels: {
          enabled: false,
        },
        grid: {
          show: false,
        },
        legend: {
          show: false,
        },
        chart: {
          type: 'line',
        },
        // forecastDataPoints: {
        //   count: 7,
        // },
        stroke: {
          width: 5,
          curve: 'smooth',
        },
        xaxis: {
          type: 'datetime',
          categories: [
            '1/11/2000',
            '2/11/2000',
            '3/11/2000',
            '4/11/2000',
            '5/11/2000',
            '6/11/2000',
            '7/11/2000',
            '8/11/2000',
            '9/11/2000',
            '10/11/2000',
            '11/11/2000',
            '12/11/2000',
            '1/11/2001',
            '2/11/2001',
            '3/11/2001',
            '4/11/2001',
            '5/11/2001',
            '6/11/2001',
          ],
          tickAmount: 10,
          labels: {
            show: false,
          },
          axisBorder: {
            show: false,
          },
          axisTicks: {
            show: false,
          },
        },
        yaxis: {
          labels: {
            show: false,
          },
          axisBorder: {
            show: false,
          },
          axisTicks: {
            show: false,
          },
        },
        title: {
          text: 'Daily activity',
          align: 'left',
          style: {
            fontSize: '30px',
            color: '#fff',
            fontFamily: 'Quicksand',
          },
        },
      }}
      series={[
        {
          name: 'Purchases',
          data: [4, 3, 10, 19, 29, 19, 22, 29, 12, 17, 19, 5, 13, 9, 17, 2, 7, 5],
        },
        {
          name: 'Purchases',
          data: [14, 23, 10, 16, 9, 12, 28, 39, 22, 10, 9, 25, 3, 9, 7, 22, 17, 5],
        },
      ]}
      type="line"
      height={310}
      className={className}
    />
  )
}
