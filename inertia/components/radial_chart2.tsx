import ReactApexChart from 'react-apexcharts';

export default function RadialChart2() {
  return (
    <div>
      <div id="chart" style={{marginTop: "20px"}}>
        <ReactApexChart
          options={{
            chart: {
              height: 280,
              type: 'radialBar',
            },
            plotOptions: {
              radialBar: {
                hollow: {
                  size: '70%'
                  
                },
                track: {
                  strokeWidth: '100%', // Adjust stroke width to match hollow size
                  //color: "red"
                },
                dataLabels: {
                  name: {
                    fontSize: '22px',
                  },
                  value: {
                    fontSize: '16px',
                  },
                  total: {
                    show: true,
                    label: '1450',
                    fontSize: '25px', // Increase font size
                    fontWeight: 'bold', // Make the text bold
                    color: '#000', // Change the color if needed
                    formatter: () => 'Calories',
                    //color: '#FF5733', // Custom fill color for the radial bar
                  },
                },
              },
            },
            labels: ['Apples'],
          }}
          series={[75]}
          type="radialBar"
          height={280}
        />
      </div>
      <div id="html-dist"></div>
    </div>
  );
}
