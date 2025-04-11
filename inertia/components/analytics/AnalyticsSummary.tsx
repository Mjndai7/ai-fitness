import React from 'react';
import type { AnalyticsSummaryData } from '~/types/analytics';

interface AnalyticsSummaryProps {
  summary: AnalyticsSummaryData;
}

export const AnalyticsSummary: React.FC<AnalyticsSummaryProps> = ({ summary }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="p-4 shadow rounded bg-white">
        <h3 className="font-bold">Period</h3>
        <p>{summary.period}</p>
      </div>
      <div className="p-4 shadow rounded bg-white">
        <h3 className="font-bold">Date Range</h3>
        <p>{summary.startDate} to {summary.endDate}</p>
      </div>
      <div className="p-4 shadow rounded bg-white">
        <h3 className="font-bold">Target Calories</h3>
        <p>{summary.targetCalories}</p>
      </div>
      <div className="p-4 shadow rounded bg-white">
        <h3 className="font-bold">Calories Consumed</h3>
        <p>{summary.caloriesConsumed}</p>
      </div>
      <div className="p-4 shadow rounded bg-white">
        <h3 className="font-bold">Calories Burnt</h3>
        <p>{summary.caloriesBurnt}</p>
      </div>
      <div className="p-4 shadow rounded bg-white">
        <h3 className="font-bold">Remaining Calories</h3>
        <p>{summary.remainingCalories}</p>
      </div>
    </div>
  );
};

export default AnalyticsSummary;