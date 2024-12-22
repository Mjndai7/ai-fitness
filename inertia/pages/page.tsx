'use client'

import React, { useState, useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Button } from '~/components/ui/button'
import { Activity, MessageSquare, Zap, Menu, User, ArrowRight } from 'lucide-react'
import { FAQAccordion } from '~/components/home/faqs'
import { Features } from '~/components/home/features'

export default function Page() {
  const [isScrolled, setIsScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80; // Adjust this value based on your header height
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  }

  return (
    <div className="w-full mx-auto flex flex-col min-h-screen bg-white">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#ff8e28] z-50"
        style={{ scaleX }}
      />
      <header className={`px-4 lg:px-6 h-16 flex items-center justify-between border-b fixed top-0 left-0 right-0 bg-white transition-opacity duration-300 ${isScrolled ? 'opacity-100' : 'opacity-0 pointer-events-none'} z-40`}>
        <motion.a
          href="/"
          className="flex items-center gap-2 text-2xl font-bold text-[#0d2137]"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Activity className="h-6 w-6 text-[#ff8e28]" />
          Myfitnessbuddy
        </motion.a>
        <nav className="flex items-center gap-6">
          <motion.button
            className="md:hidden"
            aria-label="Toggle menu"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Menu className="h-6 w-6" />
          </motion.button>
          <div className="hidden md:flex gap-6">
            {['Features', 'AI Assistant', 'FAQ'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-[#0d2137] hover:text-[#2e77ae] transition-colors cursor-pointer"
                onClick={(e) => handleSmoothScroll(e, item.toLowerCase().replace(' ', '-'))}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {item}
              </motion.a>
            ))}
          </div>
        </nav>
        <div className="flex gap-4">
          <motion.a
            href="/login"
            className="text-[#0d2137] hover:text-[#2e77ae] transition-colors pt-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <User className="h-6 w-6" />
          </motion.a>
          <motion.a
            href="/register"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button className="bg-[#ff8e28] text-white hover:bg-[#ff8e28]/90">
              Get Started
            </Button>
          </motion.a>
        </div>
      </header>
      <main className="mx-auto w-full">
        <div className="grid place-items-center">
          <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-[#2e77ae] relative overflow-hidden">
            <div className="absolute inset-0 z-0">
              <img
                src="/placeholder.svg?height=1080&width=1920"
                alt="Background"
                className="object-cover w-full h-full opacity-10"
              />
            </div>
            <motion.div
              className="absolute top-4 right-4 z-10"
              {...fadeInUp}
              transition={{ ...fadeInUp.transition, delay: 0.2 }}
            >
              <a href="/login">
                <motion.button
                  className="p-2 rounded-full bg-white text-[#2e77ae] hover:bg-gray-200"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <User className="h-6 w-6" />
                </motion.button>
              </a>
            </motion.div>
            <div className="container relative z-10 px-4 md:px-6 flex flex-col items-center justify-center text-center space-y-8">
              <motion.div
                className="space-y-4"
                {...fadeInUp}
              >
                <motion.h1
                  className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-white drop-shadow-lg"
                  {...fadeInUp}
                  transition={{ ...fadeInUp.transition, delay: 0.3 }}
                >
                  Transform Your Lifestyle
                  <span className="block text-[#ff8e28]">With AI-Powered Fitness</span>
                </motion.h1>
                <motion.p
                  className="max-w-[800px] text-xl md:text-2xl text-gray-100 mx-auto font-light"
                  {...fadeInUp}
                  transition={{ ...fadeInUp.transition, delay: 0.4 }}
                >
                  Your intelligent nutrition companion. Track meals, understand your habits, and make healthier choices with AI-powered insights.
                </motion.p>
              </motion.div>
              <motion.div
                className="flex flex-col sm:flex-row gap-4 w-full max-w-md"
                {...fadeInUp}
                transition={{ ...fadeInUp.transition, delay: 0.5 }}
              >
                <a href="/register" className="flex-grow">
                  <motion.button
                    className="w-full bg-[#ff8e28] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#ff8e28]/90 transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#ff8e28] focus:ring-opacity-50 shadow-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Start Your Journey
                  </motion.button>
                </a>
                <a href="#features" className="flex-grow">
                  <motion.button
                    className="w-full bg-white text-[#2e77ae] px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 shadow-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => handleSmoothScroll(e as any, 'features')}
                  >
                    Explore Features
                  </motion.button>
                </a>
              </motion.div>
              <motion.div
                className="mt-12"
                {...fadeInUp}
                transition={{ ...fadeInUp.transition, delay: 0.6 }}
              >
                <motion.a
                  href="#ai-assistant"
                  className="inline-flex items-center text-white hover:text-[#ff8e28] transition-colors duration-300 cursor-pointer"
                  onClick={(e) => handleSmoothScroll(e, 'ai-assistant')}
                  whileHover={{ x: 10 }}
                >
                  <span className="mr-2">Discover our AI Assistant</span>
                  <ArrowRight className="h-5 w-5" />
                </motion.a>
              </motion.div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent z-10"></div>
          </section>

          <section id="features" className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
            <Features />
          </section>

          <motion.section
            id="ai-assistant"
            className="w-full py-12 md:py-24 lg:py-20 bg-[#cfe8fa]"
            {...fadeInUp}
          >
            <div className="container px-4 md:px-6">
              <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_450px]">
                <div className="flex flex-col justify-center space-y-4">
                  <div className="space-y-2">
                    <motion.div
                      className="inline-block rounded-lg bg-[#eoeaf5] px-3 py-1 text-sm text-[#2e77ae]"
                      {...fadeInUp}
                      transition={{ ...fadeInUp.transition, delay: 0.2 }}
                    >
                      AI-Powered Assistant
                    </motion.div>
                    <motion.h2
                      className="text-3xl font-bold tracking-tighter sm:text-4xl xl:text-5xl/none text-[#0d2137]"
                      {...fadeInUp}
                      transition={{ ...fadeInUp.transition, delay: 0.3 }}
                    >
                      Your Personal Fitness Coach on WhatsApp
                    </motion.h2>
                    <motion.p
                      className="max-w-[600px] text-gray-500 md:text-xl"
                      {...fadeInUp}
                      transition={{ ...fadeInUp.transition, delay: 0.4 }}
                    >
                      Connect with our AI-powered fitness assistant directly through WhatsApp. Powered by <span className="font-bold text-[#2e77ae]">Elloe Technology</span>, it offers instant workout guidance, meal recommendations, and progress tracking through a simple chat interface.
                    </motion.p>
                  </div>
                  <motion.div
                    className="flex items-center gap-4"
                    {...fadeInUp}
                    transition={{ ...fadeInUp.transition, delay: 0.5 }}
                  >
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
                  </motion.div>
                </div>
                <motion.div
                  className="mx-auto lg:mx-0 relative"
                  {...fadeInUp}
                  transition={{ ...fadeInUp.transition, delay: 0.6 }}
                >
                  <div className="relative h-[500px] w-[300px] rounded-3xl border-8 border-[#0d2137] shadow-2xl">
                    <div className="absolute inset-0 bg-[#e0eaf5] rounded-2xl overflow-hidden">
                      <img
                        src="/images/Chatbot.gif"
                        alt="WhatsApp chat interface"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.section>

          <motion.section
            className="w-full py-12 md:py-24 lg:py-32 bg-[#0d2137] text-white"
            {...fadeInUp}
          >
            <div className="container px-4 md:px-6">
              <div className="grid gap-10 px-10 md:gap-16 lg:grid-cols-2">
                <div className="space-y-4">
                  <motion.h2
                    className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
                    {...fadeInUp}
                    transition={{ ...fadeInUp.transition, delay: 0.2 }}
                  >
                    Ready to Transform Your Fitness Journey?
                  </motion.h2>
                  <motion.p
                    className="text-gray-300 md:text-xl"
                    {...fadeInUp}
                    transition={{ ...fadeInUp.transition, delay: 0.3 }}
                  >
                    Join thousands of users who have already achieved their fitness goals with our platform.
                  </motion.p>
                  <motion.div
                    className="flex w-full max-w-sm space-x-2"
                    {...fadeInUp}
                    transition={{ ...fadeInUp.transition, delay: 0.4 }}
                  >   
                    <a href="/register" className="flex-grow">
                      <motion.button
                        className="bg-[#ff8e28] text-white hover:bg-[#ff8e28]/90 px-6 py-3 rounded-lg font-medium w-full"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Join Us Today
                      </motion.button>
                    </a>  
                  </motion.div>
                </div>
                <div className="grid gap-4 text-center sm:grid-cols-2">
                  {[
                    { number: "10K+", label: "Meal Plans" },
                    { number: "500+", label: "Workout Plans" },
                    { number: "95%", label: "Success Rate" },
                    { number: "24/7", label: "Support" }
                  ].map((stat, index) => (
                    <motion.div
                      key={index}
                      className="bg-[#2e77ae]/10 rounded-lg p-8"
                      {...fadeInUp}
                      transition={{ ...fadeInUp.transition, delay: 0.2 + index * 0.1 }}
                    >
                      <h3 className="text-3xl font-bold text-[#ff8e28]">{stat.number}</h3>
                      <p className="text-gray-300">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.section>

          <motion.section
            id="faq"
            className="w-full py-12 md:py-24 lg:py-32"
            {...fadeInUp}
          >
            <div className="container px-4 md:px-6">
              <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <motion.h2
                  className="text-3xl font-bold tracking-tighter sm:text-5xl text-[#0d2137]"
                  {...fadeInUp}
                  transition={{ ...fadeInUp.transition, delay: 0.2 }}
                >
                  Frequently Asked Questions
                </motion.h2>
                <motion.p
                  className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed"
                  {...fadeInUp}
                  transition={{ ...fadeInUp.transition, delay: 0.3 }}
                >
                  Find answers to common questions about Myfitnessbuddy and how it can help you achieve your health goals.
                </motion.p>
              </div>
              <motion.div
                className="mx-auto max-w-3xl mt-8"
                {...fadeInUp}
                transition={{ ...fadeInUp.transition, delay: 0.4 }}
              >
                <FAQAccordion />
              </motion.div>
            </div>
          </motion.section>
        </div>
      </main>
      <motion.footer
        className="w-full border-t py-6 bg-[#eoeaf5]"
        {...fadeInUp}
        transition={{ ...fadeInUp.transition, delay: 0.5 }}
      >
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <motion.div
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Activity className="h-6 w-6 text-[#ff8e28]" />
              <span className="text-lg font-bold text-[#0d2137]">Myfitnessbuddy</span>
            </motion.div>
            <p className="text-sm text-gray-500">
              © 2024 Myfitnessbuddy. All rights reserved.
            </p>
            <nav className="flex gap-4">
              {['Terms', 'Privacy', 'Contact'].map((item) => (
                <motion.a
                  key={item}
                  href="#"
                  className="text-sm text-gray-500 hover:text-[#2e77ae]"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {item}
                </motion.a>
              ))}
            </nav>
          </div>
        </div>
      </motion.footer>
      <style>{`
        html {
          scroll-behavior: smooth;
        }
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
}

