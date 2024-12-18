'use client'

import React, { useState, useEffect } from 'react'
import { ActivityCards } from '~/components/main/ActivityCards'
import { GoalProgress } from '~/components/main/GoalProgress'


// Custom hook for detecting screen size
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth < 640)
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return isMobile
}

export default function ActivityAndGoalCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const isMobile = useIsMobile()

  const slides = [
    { component: <ActivityCards />, label: 'Activity Cards' },
    { component: <GoalProgress />, label: 'Goal Progress' },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  if (!isMobile) {
    return (
      <div className="space-y-4">
        <ActivityCards />
        <GoalProgress />
      </div>
    )
  }

  return (
    <div className="relative">
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-300 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div key={index} className="w-full flex-shrink-0">
              {slide.component}
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 rounded-full ${
              currentSlide === index ? 'bg-primary-500' : 'bg-gray-300'
            }`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
      <button
        className="sr-only"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        Previous
      </button>
      <button
        className="sr-only"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        Next
      </button>
    </div>
  )
}