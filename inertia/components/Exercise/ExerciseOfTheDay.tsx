/* eslint-disable unicorn/filename-case */
export default function ExerciseOfTheDay() {
  return (
    <div className="text-white h-full flex flex-col justify-between">
      <h2 className="text-2xl font-bold mb-2">Exercise of the Day</h2>
      <div>
        <h3 className="text-xl font-semibold">High-Intensity Interval Training (HIIT)</h3>
        <p className="mt-2">
          Boost your metabolism and burn calories with this 30-minute HIIT workout.
        </p>
      </div>
      <button className="bg-blue-500 text-white px-4 py-2 rounded-md mt-4 self-start">
        Start Workout
      </button>
    </div>
  )
}
