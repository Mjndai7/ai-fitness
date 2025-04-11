import React from 'react';
import ReactApexChart from 'react-apexcharts';
import type { DailyBreakdown } from '~/types/analytics';

interface DailyBreakdownChartProps {
  dailyData: DailyBreakdown[];
}

const DailyBreakdownChart: React.FC<DailyBreakdownChartProps> = ({ dailyData }) => {
  // Prepare chart data from the daily breakdown
  const categories = dailyData.map(item => item.date);
  const series = [
    {
      name: 'Calories Consumed',
      data: dailyData.map(item => item.caloriesConsumed),
    },
    {
      name: 'Calories Burnt',
      data: dailyData.map(item => item.caloriesBurnt),
    }
  ];

  const options = {
    chart: {
      type: 'line',
      zoom: { enabled: false },
    },
    dataLabels: { enabled: false },
    stroke: { curve: 'smooth' },
    xaxis: {
      categories: categories,
      type: 'category',
    },
    yaxis: {
      title: { text: 'Calories' }
    },
    legend: { position: 'top' }
  };

  return (
    <div>
      <ReactApexChart options={options} series={series} type="line" height={350} />
    </div>
  );
};

export default DailyBreakdownChart;