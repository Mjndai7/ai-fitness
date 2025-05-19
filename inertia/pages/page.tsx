import BMICalculator from '~/components/BMI-calculator'
import FeatureGrid from '~/components/feature-grid'
import Footer from '~/components/footer'
import { BiUser } from 'react-icons/bi'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col w-full p-4 pt-2 mx-auto bg-white">
      {/* Header with Progress Bar */}
      <header className="w-full md:px-4 my-2 flex items-center justify-center bg-white/90 backdrop-blur-sm top-0 z-50">
        <div className="w-full mx-auto flex items-center justify-between">
          <a href="/">
            <div className="flex items-center gap-2">
              <div className=" ">
                <img
                  src="/icons/aura.png"
                  alt="MyFitnessBuddy Logo"
                  className="object-cover h-[35px] w-[45px] lg:h-[55px] lg:w-[75px] "
                />
              </div>
              <div className="font-bold text:2xl lg:text-3xl tracking-tighter leading-none text-gray-900">
                MYFITNESS
                <br />
                <span className="text-[#95E792]">
                  BUDDY
                  <sup className="text-xs md:align-super ml-0.5">©</sup>
                </span>
              </div>
            </div>
          </a>
          <nav className=" md:flex items-center gap-4 font-medium">
            <a href="/login">
              <div className="rounded bg-brand hover:bg-gray-900 text-sm md:text-md text-black hover:text-white py-0.5 pl-0.5 pr-4 gap-2 w-fit flex items-center">
                <div className="rounded">
                  <img
                    src="/icons/btn-white.svg?height=5&width=5"
                    alt="Person lifting weights"
                    className="object-cover w-8 h-6 lg:w-14 lg:h-10 opacity-80 rounded"
                  />
                </div>
                <span className="px-2"> LOGIN</span>
              </div>
            </a>
          </nav>
        </div>
      </header>
      {/* Hero Section */}
      <main className="flex-1 mt-2 h-[600px] md:h-screen  mb-8 rounded-3xl bg-gray-900/50 ">
        <div className="relative w-full h-screen overflow-hidden rounded-3xl">
          {/* Hero Background Image */}
          <div className="absolute inset-0 z-0">
            <img
              src="/images/hero.png"
              alt="Person exercising at sunset"
              className="object-cover w-full h-full rounded-3xl h-[600px] md:h-screen "
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/30 to-black/50" />
          {/* Content Overlay */}
          <div className="relative z-10 h-full flex flex-col justify-end w-full px-2 ">
            <div className="w-full container pl-4 md:pl-0  pb-16 grid md:flex col gap-4 items-end">
              <div className="space-y-6 md:flex col  ">
                <div className="space-y-1 min-w-[150px] md:pt-7">
                  <h2 className="text-white font-bold text-sm ">LIVE SMART </h2>
                  <h2 className="text-white font-bold text-sm ">LIVE STRONG</h2>
                </div>
                <div className="md:min-w-[450px] items-start">
                  <p className="text-white/90  text-sm lg:text-lg mb-4">
                    Whether you're a beginner or a seasoned athlete, our personalized workouts,
                    expert nutrition guidance. Transform your body and mind with routines that fit
                    your lifestyle. Join today and start your journey to a healthier, happier you!
                  </p>
                  <a href="/register" className="mt-4 md:mt-0">
                    <div className="rounded text-gray-700 bg-white text-md hover:bg-gray-800 hover:text-white  py-0.5 pl-0.5 pr-4 gap-2 w-fit flex items-center">
                      <div className="rounded">
                        <img
                          src="/icons/btn.svg?height=5&width=5"
                          alt="Person lifting weights"
                          className="object-cover w-12 h-10 opacity-80 rounded"
                        />
                      </div>
                      GET STARTED
                    </div>
                  </a>
                </div>
              </div>

              <div className="hidden lg:flex text-left">
                <h1 className="text-white text-4xl md:text-8xl font-bold tracking-tight">
                  MyFitness
                  <br />
                  <span className="text-[#95E792]">
                    Buddy
                    <sup className="text-[22px] md:align-super ml-1">©</sup>
                  </span>
                </h1>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Story Section */}
      <section className="flex-1 bg-white w-full">
        <div className="container mx-auto ">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-full md:w-1/3 rounded-3xl overflow-hidden">
              <div className="hidden md:flex relative bg-gray-900 rounded-lg overflow-hidden w-full h-[180px] md:h-[400px] md:max-w-[200px] rounded-2xl">
                <img
                  src="/images/Background.png?height=600&width=400"
                  alt="Person lifting weights"
                  className="object-cover w-full h-full opacity-80 rounded-2xl"
                />
                <div className="absolute inset-0 p-6 flex flex-col justify-start">
                  <div className="text-white text-lg md:text-sm  font-bold">
                    <p>LIVE</p>
                    <p>SMART</p>
                    <p>LIVE</p>
                    <p>STRONG</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full  space-y-6">
              <p className="text-gray-700">
                Whether you're a beginner or a seasoned athlete, our personalized workouts, expert
                guidance, and supportive community are here to help you every step of the way.
                Transform your body and mind with routines that fit your lifestyle. Join today and
                start your journey to a healthier, happier you!
              </p>

              <h2 className="text-4xl mb-4 md:text-2xl lg:text-[56px] font-extrabold tracking-tight leading-[45px] lg:leading-[69px]">
                The story behind our{' '}
                <span className="bg-[#95E792] px-1 tracking-tight">awesome</span> platform.
              </h2>
              {/* <a href="/register mt-4">
                <div className="rounded bg-gray-700 hover:bg-gray-900 text-white py-0.5 pl-0.5 pr-4 gap-2 w-fit flex items-center">
                  <div className="rounded">
                    <img
                      src="/icons/btn.svg?height=5&width=5"
                      alt="Person lifting weights"
                      className="object-cover w-12 h-10 opacity-80 rounded"
                    />
                  </div>
                  LEARN MORE
                </div>
              </a>*/}
            </div>

            <div className="w-full md:w-[800px] rounded-3xl">
              <img
                src="/images/training.webp?height=600&width=400"
                alt="People exercising outdoors"
                className="object-cover w-full h-auto rounded-3xl"
              />
            </div>
          </div>
        </div>
      </section>
      {/* Features Section (Preview) */}
      <FeatureGrid />
      <BMICalculator />
      <Footer />
    </div>
  )
}
