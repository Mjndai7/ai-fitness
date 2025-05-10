import {
  MdFitnessCenter,
  MdRestaurant,
  MdInsights,
  MdMonitorHeart,
  MdSelfImprovement,
  MdGroups,
} from 'react-icons/md'
import Footer from '~/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[500px] rounded-3xl m-6 flex items-center justify-center">
        <img
          src="/placeholder.svg?height=500&width=1200"
          alt="Fitness background"
          className="object-cover brightness-50 rounded-3xl m-6"
          priority
        />
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="container mx-auto px-4 h-full flex flex-col">
            <div className="flex justify-between items-center py-6">
              <div className="text-emerald-400 font-bold text-xl">mybuddy</div>
              <div className="text-white text-sm">HOME / SERVICE</div>
            </div>

            <div className="flex-1 flex flex-col justify-center max-w-3xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                YOUR FITNESS JOURNEY TAILORED FOR YOUR SUCCESS
              </h1>
              <p className="text-white text-lg mt-6 mb-8">
                At mybuddy, we know that fitness is not a one-size-fits-all journey. That's why we
                offer a wide range of features, each designed to provide the support you need,
                wherever you are on your fitness path.
              </p>
              <div>
                <a
                  href="#contact"
                  className="inline-flex items-center bg-white text-emerald-700 px-6 py-3 rounded-md font-medium"
                >
                  <span className="w-6 h-6 mr-2 bg-emerald-400 rounded-md"></span>
                  DOWNLOAD APP
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Track Your Fitness Journey Section */}
      <section className="bg-white my-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Track Your Fitness Journey</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-3xl border border-gray-200">
              <div className="text-emerald-700 mb-4">
                <MdFitnessCenter className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-emerald-700">Workout Tracking</h3>
              <p className="text-gray-600 text-md mb-4">
                Log your exercises, sets, reps, and weights. Track your progress over time with
                detailed analytics.
              </p>
            </div>

            <div className="p-6 rounded-3xl border border-gray-200">
              <div className="text-emerald-700 mb-4">
                <MdRestaurant className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-emerald-700">Nutrition Logging</h3>
              <p className="text-gray-600 mb-4">
                Track your meals, calories, and macronutrients. Create meal plans and monitor your
                dietary habits.
              </p>
            </div>

            <div className="p-6 rounded-3xl border border-gray-200">
              <div className="text-emerald-700 mb-4">
                <MdInsights className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-emerald-700">Progress Visualization</h3>
              <p className="text-gray-600 mb-4 text-md">
                See your progress with intuitive charts and graphs. Set goals and celebrate your
                achievements.
              </p>
            </div>
            <div className="p-6 rounded-3xl border border-gray-200 bg-white">
              <div className="text-emerald-700 mb-4">
                <MdMonitorHeart className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-emerald-700">Health Metrics</h3>
              <p className="text-gray-600 text-md mb-4">
                Monitor vital health metrics like heart rate, sleep quality, and stress levels.
                Connect with wearable devices for seamless tracking.
              </p>
            </div>

            <div className="p-6 rounded-3xl border border-gray-200 bg-white">
              <div className="text-emerald-700 mb-4">
                <MdSelfImprovement className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-emerald-700">Guided Workouts</h3>
              <p className="text-gray-600 mb-4">
                Access hundreds of guided workout routines from certified trainers. Follow along
                with video instructions for proper form and technique.
              </p>
            </div>

            <div className="p-6 rounded-3xl border border-gray-200 bg-white">
              <div className="text-emerald-700 mb-4">
                <MdGroups className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-emerald-700">Community Support</h3>
              <p className="text-gray-600 mb-4 text-md">
                Connect with like-minded fitness enthusiasts. Join challenges, share achievements,
                and motivate each other on your wellness journeys.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* App Features Showcase */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold mb-6">Your Personal Wellness Companion</h2>
              <p className="text-gray-600 mb-8">
                mybuddy is more than just a fitness app - it's your personal wellness companion that
                adapts to your unique needs and goals. Whether you're just starting your fitness
                journey or you're a seasoned athlete, mybuddy provides the tools and insights you
                need to succeed.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-emerald-700 mr-3 mt-1">
                    <MdFitnessCenter className="h-5 w-5" />
                  </span>
                  <span>Personalized workout recommendations based on your goals</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-700 mr-3 mt-1">
                    <MdRestaurant className="h-5 w-5" />
                  </span>
                  <span>AI-powered meal planning that adapts to your dietary preferences</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-700 mr-3 mt-1">
                    <MdMonitorHeart className="h-5 w-5" />
                  </span>
                  <span>
                    Comprehensive health insights that help you understand your body better
                  </span>
                </li>
              </ul>
            </div>
            <div className="md:w-1/2">
              <div className="relative h-[500px] w-full">
                <img
                  src="/placeholder.svg?height=500&width=400"
                  alt="mybuddy app screenshot"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-emerald-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Start Your Wellness Journey Today</h2>
          <p className="max-w-2xl mx-auto mb-8">
            Join thousands of users who have transformed their lives with mybuddy. Download the app
            now and take the first step toward a healthier, happier you.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-emerald-700 px-8 py-3 rounded-md font-medium">
              Download for iOS
            </button>
            <button className="bg-white text-emerald-700 px-8 py-3 rounded-md font-medium">
              Download for Android
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white  m-4">
        <Footer />
      </footer>
    </main>
  )
}
