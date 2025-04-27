export default function AnalyzePlan({
  progress,
  recommendations,
  totalCalories,
  totalProteins,
  totalCarbs,
  totalFats,
}: any) {
  return (
    <div>
      <h1>Meal Log Analysis</h1>
      <p>
        Calories: {totalCalories} ({progress.calories.toFixed(1)}%)
      </p>
      <p>
        Proteins: {totalProteins} ({progress.proteins.toFixed(1)}%)
      </p>
      <p>
        Carbs: {totalCarbs} ({progress.carbs.toFixed(1)}%)
      </p>
      <p>
        Fats: {totalFats} ({progress.fats.toFixed(1)}%)
      </p>
      <ul>
        {recommendations.map((rec: string, i: number) => (
          <li key={i}>{rec}</li>
        ))}
      </ul>
    </div>
  )
}
