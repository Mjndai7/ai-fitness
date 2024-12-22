'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Camera, Edit3, List, FileText, ShoppingCart, Mic, Layout, Target, BarChart2, TrendingUp, Users, BarChart3 } from 'lucide-react'

interface Feature {
  icon: React.ElementType;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: Camera,
    title: "AI-Powered Food Recognition",
    description: "Snap a photo and let AI identify ingredients, portions, and nutrition instantly."
  },
  {
    icon: Edit3,
    title: "Meal Logging and Editing",
    description: "Easily record and edit meals with our user-friendly interface."
  },
  {
    icon: List,
    title: "Ingredients and Calorie Breakdown",
    description: "View detailed nutrition info, including macros and vitamins, for every meal."
  },
  {
    icon: FileText,
    title: "Generate Full Recipes",
    description: "Turn meal photos into recipes with ingredients and cooking instructions."
  },
  {
    icon: ShoppingCart,
    title: "Grocery List Integration",
    description: "Convert recipes into smart shopping lists for easy grocery planning."
  },
  {
    icon: Mic,
    title: "Multi-Input Tracking",
    description: "Log meals using voice, photos, or quick text for convenience."
  },
  {
    icon: Layout,
    title: "Quick View Widget",
    description: "Track daily nutrition goals with a customizable home screen widget."
  },
  {
    icon: Target,
    title: "Custom Goal Setting",
    description: "Set personalized health goals and track progress over time."
  },
  {
    icon: BarChart2,
    title: "Health Score",
    description: "Instantly assess meals with our health scoring algorithm."
  },
  {
    icon: BarChart3,
    title: "Progress Tracking",
    description: "Visual insights into your fitness journey with detailed analytics."
  },
  {
    icon: TrendingUp,
    title: "Analytics and Insights",
    description: "Discover patterns and get personalized eating recommendations."
  },
  {
    icon: Users,
    title: "Community Engagement",
    description: "Connect with others, share recipes, and celebrate milestones."
  }
];

export function Features() {
  return (
    <section id="features" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-center space-y-4 text-center"
        >
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-[#0d2137]">
              Features that Empower You
            </h2>
            <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Everything you need to transform your relationship with food and nutrition.
            </p>
          </div>
        </motion.div>
        <div className="mx-auto grid gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-3 mt-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex flex-col items-center space-y-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="rounded-full bg-[#eoeaf5] p-3">
                  <Icon className="h-12 w-12 text-[#ff8e28]" />
                </div>
                <h3 className="text-xl font-bold text-[#0d2137] text-center">{feature.title}</h3>
                <p className="text-gray-500 text-center">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

