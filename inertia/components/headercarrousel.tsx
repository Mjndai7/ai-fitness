'use client'

import { useState, useEffect, useCallback } from 'react'
import { useMediaQuery } from 'react-responsive'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { ActivityCards } from './main/ActivityCards'
import { FoodTable } from './main/FoodTable'
import { GoalProgress } from './main/GoalProgress'
import { HeaderCard } from './main/HeaderCard'
import { Card } from './ui/card'
import { Button } from './ui/button'

// Assume these components are imported from their respective files

export default function HeaderCarrousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false })
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)
  const isLargeScreen = useMediaQuery({ query: '(min-width: 1024px)' })

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi])

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setCanScrollPrev(emblaApi.canScrollPrev())
    setCanScrollNext(emblaApi.canScrollNext())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
  }, [emblaApi, onSelect])

  const CarouselContent = () => (
    <div className="overflow-hidden" ref={emblaRef}>
      <div className="flex">
        {[HeaderCard, ActivityCards, GoalProgress, FoodTable].map((Component, index) => (
          <div className="flex-[0_0_100%] min-w-0" key={index}>
            <Card className="m-4">
              <Component />
            </Card>
          </div>
        ))}
      </div>
    </div>
  )

  const VerticalContent = () => (
    <div className="space-y-8">
      <HeaderCard />
      <ActivityCards />
      <GoalProgress />
      <FoodTable />
    </div>
  )

  return (
    <div className="container mx-auto px-4">
      {isLargeScreen ? (
        <VerticalContent />
      ) : (
        <div className="relative">
          <CarouselContent />
          <div className="absolute inset-x-0 bottom-0 flex justify-center gap-2 py-4">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              disabled={!canScrollPrev}
              onClick={scrollPrev}
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="sr-only">Previous slide</span>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              disabled={!canScrollNext}
              onClick={scrollNext}
            >
              <ChevronRight className="h-4 w-4" />
              <span className="sr-only">Next slide</span>
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}