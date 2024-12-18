"use client"

import { useState } from "react"
import { Info } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "~/components/ui/tooltip"
import { TargetSettingsPopup } from "./target-settings-popup"

export default function EnergySummary() {
  const [targets, setTargets] = useState({
    calories:0.1,
    protein: 0.1,
    carbs: 0.1,
    fat: 0.1
  })

  const circleSize = 120
  const strokeWidth = 8
  const radius = (circleSize - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI

  const calculateProgress = (current: number, total: number) => {
    const percentage = (current / total) * 100
    return circumference - (circumference * percentage) / 100
  }

  const handleSaveTargets = (newTargets: typeof targets) => {
    setTargets(newTargets)
  }

  return (
    <div className="grid gap-8 xl:grid-cols-2 pb-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-xl font-bold">
            <div className="flex items-center gap-2">
              Energy Summary
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="h-4 w-4 text-gray-400" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Your daily energy breakdown</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between gap-4">
            {[            
              { label: "target", value: 2000, total: 2000, color: "#A855F7" },
              { label: "Consumed", value: 1, total: targets.calories, color: "#06B6D4" },
              { label: "Deficit", value: 1999, total: 2000, color: "#E2E8F0" },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center">
                <div className="relative h-[120px] w-[120px]">
                  <svg className="h-full w-full -rotate-90">
                    <circle
                      cx={circleSize / 2}
                      cy={circleSize / 2}
                      r={radius}
                      fill="none"
                      stroke="#F1F5F9"
                      strokeWidth={strokeWidth}
                    />
                    <circle
                      cx={circleSize / 2}
                      cy={circleSize / 2}
                      r={radius}
                      fill="none"
                      stroke={item.color}
                      strokeWidth={strokeWidth}
                      strokeDasharray={circumference}
                      strokeDashoffset={calculateProgress(item.value, item.total)}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-xl font-bold">{item.value}</span>
                    <span className="text-xs text-gray-500">kcal</span>
                  </div>
                </div>
                <span className="mt-2 text-sm font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-xl font-bold">
            <div className="flex items-center gap-2">
              Targets
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="h-4 w-4 text-gray-400" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Your daily macro nutrient targets</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </CardTitle>
          <TargetSettingsPopup currentTargets={targets} onSave={handleSaveTargets} />
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { name: "calories", current: 0.0, target: targets.calories, unit: "g", color: "bg-[#2e77ae]" },
            { name: "Protein", current: 0.0, target: targets.protein, unit: "g", color: "bg-[#2e77ae]" },
            { name: "Net Carbs", current: 0.0, target: targets.carbs, unit: "g", color: "bg-[#od2137]" },
            { name: "Fat", current: 0.0, target: targets.fat, unit: "g", color: "bg-[#ff8e28]" },
          ].map((macro) => (
            <div key={macro.name} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-medium">{macro.name}</span>
                <div className="text-right">
                  <span className="text-sm text-gray-600">
                    {macro.current} / {macro.target} {macro.unit}
                  </span>
                  <span className="ml-2 text-sm text-gray-400">
                    {((macro.current / macro.target) * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
              <div className="h-2 w-full rounded-full bg-gray-100">
                <div
                  className={`h-full rounded-full transition-all ${macro.color}`}
                  style={{
                    width: `${Math.min(100, (macro.current / macro.target) * 100)}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}