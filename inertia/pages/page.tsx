<<<<<<< Updated upstream
import { Head } from '@inertiajs/react'
import AuthLayout from '~/layouts/auth'
import { useState, useEffect } from 'react'

import Dashboard from '~/components/health-dashboard'

export default function Home(props: { user: { id: number; firstName: string } }) {
  const [currentDate, setCurrentDate] = useState('')

  useEffect(() => {
    const date = new Date()
    const options = { day: 'numeric', month: 'short' }
    const formattedDate = date.toLocaleDateString(undefined, options)
    setCurrentDate(formattedDate)
  }, [])

  {
    return (
      <AuthLayout>
        <Head title="Home" />
        <div className="px-4 max-w-8xl mx-auto space-y-2 mb-4 lg:mb-0">
          <h1 className="text-3xl font-bold "> Welcome, {props.user.firstName}!</h1>
          <p className="text-lg text-semibold">{currentDate}</p>
        </div>
        <div className="w-full">
          <Dashboard />
        </div>
      </AuthLayout>
    )
  }
=======
import React, { useState, useEffect } from 'react'
import { Button } from '../components/ui/button'
import { Activity, MessageSquare, Zap, Menu } from 'lucide-react'
import { FAQAccordion } from '~/components/home/faqs'
import { Features } from '~/components/home/features'
import { Input } from '~/components/ui/input'

export default function Page() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="w-full mx-auto flex flex-col min-h-screen bg-white">
      <header className={`px-4 lg:px-6 h-16 flex items-center justify-between border-b fixed top-0 left-0 right-0 bg-white transition-opacity duration-300 ${isScrolled ? 'opacity-100' : 'opacity-0 pointer-events-none'} z-50`}>
        <a href="#" className="flex items-center gap-2 text-2xl font-bold text-[#0d2137]">
          <Activity className="h-6 w-6 text-[#ff8e28]" />
          Myfitnessbuddy
        </a>
        <nav className="flex items-center gap-6">
          <button className="md:hidden" aria-label="Toggle menu">
            <Menu className="h-6 w-6" />
          </button>
          <div className="hidden md:flex gap-6">
            <a href="#features" className="text-[#0d2137] hover:text-[#2e77ae] transition-colors">
              Features
            </a>
            <a href="#ai-assistant" className="text-[#0d2137] hover:text-[#2e77ae] transition-colors">
              AI Assistant
            </a>
            <a href="#faq" className="text-[#0d2137] hover:text-[#2e77ae] transition-colors">
              FAQ
            </a>
          </div>
        </nav>
        <div className="flex gap-4">
          <a
            href="/login"
            className="text-[#0d2137] hover:text-[#2e77ae] transition-colors"
          >
            Sign In
          </a>
          <Button className="bg-[#ff8e28] text-white hover:bg-[#ff8e28]/90">
            Get Started
          </Button>
        </div>
      </header>
      <main className="mx-auto ">
        <div className="grid place-items-center">
          <section className="w-full py-12 md:py-24 lg:py-20 bg-[#2e77ae]relative curved-inward">
            <div className="container px-4 md:px-6">
              <div className="grid gap-6 lg:grid-cols-[1fr_500px] lg:gap-12 xl:grid-cols-[1fr_550px]">
                <div className="flex flex-col justify-center space-y-4">
                  <div className="space-y-2">
                    <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-white">
                      Transform Your Lifestyle Journey Today
                    </h1>
                    <p className="max-w-[600px] text-gray-100 md:text-xl">
                      Your intelligent nutrition companion. Track meals, understand your habits, and make healthier choices with AI-powered insights.
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 min-[400px]:flex-row">
                    <div className="flex w-full max-w-sm items-center space-x-2">
                
                      <Button className="bg-[#ff8e28] text-white hover:bg-[#ff8e28]/90">
                        Join Us Today
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="mx-auto lg:mx-0 relative">
                  <img
                    src="/images/app-screenshot.png"
                    width={350}
                    height={550}
                    alt="App screenshot"
                    className="relative rounded-2xl shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </section>
          <Features />
          <section id="ai-assistant" className="w-full py-12 md:py-24 lg:py-20 bg-[#cfe8fa]">
            <div className="container px-4 md:px-6">
              <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_450px]">
                <div className="flex flex-col justify-center space-y-4">
                  <div className="space-y-2">
                    <div className="inline-block rounded-lg bg-[#eoeaf5] px-3 py-1 text-sm text-[#2e77ae]">
                      AI-Powered Assistant
                    </div>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl xl:text-5xl/none text-[#0d2137]">
                      Your Personal Fitness Coach on WhatsApp
                    </h2>
                    <p className="max-w-[600px] text-gray-500 md:text-xl">
                      Connect with our AI-powered fitness assistant directly through WhatsApp. Powered by <span className="font-bold text-[#2e77ae]">Elloe Technology</span>, it offers instant workout guidance, meal recommendations, and progress tracking through a simple chat interface.
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ff8e28]/10">
                        <MessageSquare className="h-5 w-5 text-[#ff8e28]" />
                      </span>
                      <span className="text-sm text-gray-500">24/7 Available</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ff8e28]/10">
                        <Zap className="h-5 w-5 text-[#ff8e28]" />
                      </span>
                      <span className="text-sm text-gray-500">Instant Responses</span>
                    </div>
                  </div>
                </div>
                <div className="mx-auto lg:mx-0 relative">
                  <div className="relative h-[500px] w-[300px] rounded-3xl border-8 border-[#0d2137] shadow-2xl">
                    <div className="absolute inset-0 bg-[#eoeaf5] rounded-2xl overflow-hidden">
                      <img
                        src="/placeholder.svg?height=484&width=284"
                        width={284}
                        height={484}
                        alt="WhatsApp chat interface"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="w-full py-12 md:py-24 lg:py-32 bg-[#0d2137] text-white">
            <div className="container px-4 md:px-6">
              <div className="grid gap-10 px-10 md:gap-16 lg:grid-cols-2">
                <div className="space-y-4">
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Ready to Transform Your Fitness Journey?
                  </h2>
                  <p className="text-gray-300 md:text-xl">
                    Join thousands of users who have already achieved their fitness goals with our platform.
                  </p>
                  <div className="flex w-full max-w-sm space-x-2 ">
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      className="flex-grow"
                    />
                    <Button className="bg-[#ff8e28] text-white hover:bg-[#ff8e28]/90">
                      Join Us Today
                    </Button>
                  </div>
                </div>
                <div className="grid gap-4 text-center sm:grid-cols-2">
                  {[
                    { number: "10K+", label: "Meal Plans" },
                    { number: "500+", label: "Workout Plans" },
                    { number: "95%", label: "Success Rate" },
                    { number: "24/7", label: "Support" }
                  ].map((stat, index) => (
                    <div key={index} className="bg-[#2e77ae]/10 rounded-lg p-8">
                      <h3 className="text-3xl font-bold text-[#ff8e28]">{stat.number}</h3>
                      <p className="text-gray-300">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
          <section id="faq" className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
              <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-[#0d2137]">
                  Frequently Asked Questions
                </h2>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Find answers to common questions about Myfitnessbuddy and how it can help you achieve your health goals.
                </p>
              </div>
              <div className="mx-auto max-w-3xl mt-8">
                <FAQAccordion />
              </div>
            </div>
          </section>
        </div>
      </main>
      <footer className="w-full border-t py-6 bg-[#eoeaf5]">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <Activity className="h-6 w-6 text-[#ff8e28]" />
              <span className="text-lg font-bold text-[#0d2137]">Myfitnessbuddy</span>
            </div>
            <p className="text-sm text-gray-500">
              © 2024 Myfitnessbuddy. All rights reserved.
            </p>
            <nav className="flex gap-4">
              <a href="#" className="text-sm text-gray-500 hover:text-[#2e77ae]">
                Terms
              </a>
              <a href="#" className="text-sm text-gray-500 hover:text-[#2e77ae]">
                Privacy
              </a>
              <a href="#" className="text-sm text-gray-500 hover:text-[#2e77ae]">
                Contact
              </a>
            </nav>
          </div>
        </div>
      </footer>
      <style>{`
        .curved-inward {
          position: relative;
          background: #2e77ae;
        }
        .curved-inward::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 100%;
          height: 60px;
          background: white;
          clip-path: ellipse(50% 30px at 50% 60px);
        }
      `}</style>
    </div>
  )
>>>>>>> Stashed changes
}

