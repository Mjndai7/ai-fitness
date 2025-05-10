import { CheckCircle } from 'lucide-react'
import React from 'react'
import { Button } from '~/components/ui/button'

export default function FeatureGrid() {
  return (
    <section className=" py-16 w-full ">
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Left Panel */}
        <div className="bg-black md:min-h-[500px] overflow-hidden p-8 xl:p-20 flex flex-col justify-center rounded-3xl">
          <p className="text-emerald-400 font-medium text-xs mb-2">YOU DESERVE GREAT HEALTH</p>
          <h2 className="text-white text-3xl lg:text-4xl xl:text-5xl font-bold mb-4">
            Track every workout, see real progress!
          </h2>
          <p className="text-white/80 mb-6">
            Log your exercises, sets, reps, and weights with our intuitive workout tracker. Get
            personalized recommendations and track your progress over time.
          </p>
          <div>
            <a href="/register">
              <Button className="bg-emerald-400 rounded hover:bg-emerald-500 text-gray-800 font-medium">
                START TRACKING
              </Button>
            </a>
          </div>
        </div>

        {/* Top Right Panel */}
        <div className="rounded-lg overflow-hidden">
          <img
            src="/images/training2.webp"
            alt="Person working out with dumbbells"
            className="w-full h-full object-cover rounded-3xl"
          />
        </div>

        {/* Bottom Left Panel */}
        <div className="overflow-hidden">
          <img
            src="/images/nutrirtion3.jpg"
            alt="Person preparing healthy meal"
            className="w-full h-full object-cover rounded-3xl "
          />
        </div>

        {/* Bottom Right Panel */}
        <div className="bg-black md:min-h-[550px] overflow-hidden p-8 lg:p-20 flex flex-col justify-center rounded-3xl">
          <p className="text-emerald-400 text-xs font-medium mb-2">YOU DESERVE GREAT HEALTH</p>
          <h2 className="text-white text-3xl lg:text-4xl xl:text-5xl font-bold mb-4">
            Fuel your body, track your nutrition!
          </h2>
          <p className="text-white/80 mb-6">
            Log your meals, track calories and macros, and get personalized nutrition insights.
            Create meal plans that support your fitness goals.
          </p>
          <div>
            <a href="/dashboard">
              <Button className="bg-emerald-400 hover:bg-emerald-500 text-black font-medium">
                LOG MEALS
              </Button>
            </a>
          </div>
        </div>
      </div>
      <section className="bg-white my-20">
        <div className="">
          <h2 className="text-3xl md:text-4xl font-extrabold text-left  mb-8 pl-4 border-l-[7px] border-brand uppercase tracking-tighter">
            Reach Fitness Goals with Expert Aid
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className=" p-6 rounded-3xl border border-gray-200">
              <div className="text-emerald-700 mb-4">
                <CheckCircle className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-emerald-700">Workout Tracking</h3>
              <p className="text-gray-600 text-md mb-4">
                Log your exercises, sets, reps, and weights. Track your progress over time with
                detailed analytics.
              </p>
            </div>

            <div className="  p-6 rounded-3xl border border-gray-200">
              <div className="text-emerald-700 mb-4">
                <CheckCircle className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-emerald-700">Nutrition Logging</h3>
              <p className="text-gray-600 mb-4">
                Track your meals, calories, and macronutrients. Create meal plans and monitor your
                dietary habits.
              </p>
            </div>

            <div className="  p-6 rounded-3xl border border-gray-200">
              <div className="text-emerald-700 mb-4">
                <CheckCircle className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-emerald-700">Progress Visualization</h3>
              <p className="text-gray-600 mb-4 text-md">
                See your progress with intuitive charts and graphs. Set goals and celebrate your
                achievements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Panel for Progress Visualization */}
      <div className="relative bg-black  overflow-hidden p-8 pt-24 flex flex-col justify-center md:col-span-2 text-white rounded-3xl h">
        {/* Background image with gradient overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center rounded-3xl"
          style={{
            backgroundImage: "url('/images/cta.webp')", // Replace with your image path
          }}
        >
          <div className="absolute inset-0 bg-black/30 " /> {/* Optional dark overlay */}
        </div>

        {/* Content */}
        <div className="relative z-10 ">
          <p className="text-emerald-400 font-medium mb-2">YOU DESERVE GREAT HEALTH</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Be you, just stronger! Visualize your journey
          </h2>

          <div>
            <a href="/dashboard">
              <Button className="bg-emerald-400 hover:bg-emerald-500 text-white font-bold mt-4 rounded-2xl">
                START TODAY
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
