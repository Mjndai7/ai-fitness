import React, { useState } from 'react';
import { Flame, Clock, Utensils, Apple, Beef, DropletIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "~/components/ui/carousel"
import { useMediaQuery } from '~/hooks/use-media-query';
import { CalorieCard } from './CalorieCard';
import { MacroCard } from './MacroCard';
import { WorkoutCard } from './WorkoutCard';
import WaterIntakeDisplay from './WaterIntakeCard';

const workoutTimeData = [
  { name: 'Mon', value: 30 },
  { name: 'Tue', value: 45 },
  { name: 'Wed', value: 60 },
  { name: 'Thu', value: 30 },
  { name: 'Fri', value: 45 },
  { name: 'Sat', value: 90 },
  { name: 'Sun', value: 60 },
];

interface Metric {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
  description?: string;
}

interface CardProps {
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode;
  className?: string;
}

export function ActivityCards() {
  const isSmallDevice = useMediaQuery("(max-width: 640px)");
  const [waterIntake, setWaterIntake] = useState(0);
  const [sufficiencyLevel, setSufficiencyLevel] = useState<'Low' | 'Moderate' | 'Sufficient'>('Low');

  const handleWaterIntakeChange = (intake: number) => {
    setWaterIntake(intake);
    if (intake >= 8) {
      setSufficiencyLevel('Sufficient');
    } else if (intake >= 4) {
      setSufficiencyLevel('Moderate');
    } else {
      setSufficiencyLevel('Low');
    }
  };

  const calorieMetrics: Metric[] = [
    {
      icon: <Flame className="h-6 w-6 text-orange-500" />,
      label: 'Calories',
      value: 2560,
      color: 'text-orange-500',
      description: 'Total daily calories',
    },
    {
      icon: <Utensils className="h-6 w-6 text-blue-500" />,
      label: 'Food',
      value: 1200,
      color: 'text-blue-500',
      description: 'Calories consumed',
    },
    {
      icon: <Clock className="h-6 w-6 text-gray-500" />,
      label: 'Exercise',
      value: 180,
      color: 'text-gray-500',
      description: 'Calories burned',
    },
  ];

  const macroMetrics: Metric[] = [
    {
      icon: <Apple className="h-6 w-6 text-orange-500" />,
      label: 'Carbs',
      value: 0,
      color: 'bg-orange-500',
    },
    {
      icon: <Beef className="h-6 w-6 text-blue-500" />,
      label: 'Protein',
      value: 0,
      color: 'bg-blue-500',
    },
    {
      icon: <DropletIcon className="h-6 w-6 text-gray-500" />,
      label: 'Fat',
      value: 0,
      color: 'bg-gray-500',
    },
  ];

  const cards = [
    {
      title: "Calories",
      icon: <Flame className="h-8 w-8 text-orange-500" />,
      content: <CalorieCard metrics={calorieMetrics} />,
    },
    {
      title: "Workout Time",
      icon: <Clock className="h-8 w-8 text-blue-500" />,
      content: <WorkoutCard value="45 minutes" chartData={workoutTimeData} />,
    },
    {
      title: "Macros",
      icon: <Utensils className="h-8 w-8 text-orange-500" />,
      content: <MacroCard totalNutrients={{
        carbs: macroMetrics[0].value,
        protein: macroMetrics[1].value,
        fats: macroMetrics[2].value,
      }} />,
    },
    {
      title: "Water Intake",
      icon: <DropletIcon className="h-8 w-8 text-blue-500" />,
      content: (
        <WaterIntakeDisplay 
          waterIntake={waterIntake} 
          sufficiencyLevel={sufficiencyLevel} 
          onWaterIntakeChange={handleWaterIntakeChange}
        />
      ),
    },
  ];

  return (
    <div className="w-full">
      {isSmallDevice ? (
        <Carousel className="grid grid-cols-1 overflow-x-hidden">
          <CarouselContent className="flex">
            {cards.map((card, index) => (
              <CarouselItem 
                key={index} 
                className="flex-shrink-0 w-full"
                style={{ flexBasis: "100%" }}
              >
                <div className="p-4">
                  <ActivityCard {...card} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-end gap-2 mt-4 pr-4">
            <CarouselPrevious />
            <CarouselNext />
          </div>
        </Carousel>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 ">
          {cards.map((card, index) => (
            <ActivityCard key={index} {...card} />
          ))}
        </div>
      )}
    </div>
  );
}

function ActivityCard({ title, icon, content, className }: CardProps) {
  return (
    <Card className={`${className} bg-white text-gray-700 border border-gray-300`}>
      <CardHeader className="pb-2">
        <div className="flex items-center space-x-2">
          {icon}
          <CardTitle className="text-xl font-medium">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>{content}</CardContent>
    </Card>
  );
}

