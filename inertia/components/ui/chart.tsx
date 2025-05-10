'use client'

import * as React from 'react'
import {
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipProps,
  Bar,
  BarChart,
  Area,
  AreaChart,
  CartesianGrid,
  ComposedChart,
} from 'recharts'
import { cn } from '~/lib/utils'

const Chart = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('h-[350px] w-full overflow-hidden', className)} {...props} />
  )
)
Chart.displayName = 'Chart'

const ChartTooltip = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof Tooltip> & {
    className?: string
    valueSuffix?: string
    valuePrefix?: string
    valueFormatter?: (value: number | string) => string
    itemSorter?: (a: any, b: any) => number
  }
>(({ className, valueSuffix, valuePrefix, valueFormatter, itemSorter, ...props }, ref) => {
  const [tooltipPayload, setTooltipPayload] = React.useState<any>(null)

  const tooltipContent = (tooltipProps: TooltipProps<any, any> & { payload?: any[] }) => {
    const { active, payload, label } = tooltipProps

    if (tooltipPayload && !payload) {
      return (
        <div
          ref={ref}
          className={cn('rounded-lg border bg-background px-4 py-3 shadow-xl', className)}
        >
          <div className="flex flex-col gap-1">
            <p className="text-sm text-muted-foreground">{tooltipPayload.label}</p>
            <ul className="flex flex-col gap-2">
              {tooltipPayload.items
                .sort((a: any, b: any) => itemSorter?.(a, b) ?? 0)
                .map((item: any, index: number) => {
                  return (
                    <li
                      key={`item-${index}`}
                      className="flex items-center justify-between gap-2 whitespace-nowrap"
                    >
                      <span
                        className="gap-1 flex items-center text-xs"
                        style={{
                          color: item.color,
                        }}
                      >
                        <span
                          className="bg-current rounded-full"
                          style={{
                            width: 8,
                            height: 8,
                            boxShadow: `0 0 0 2px var(--background)`,
                            display: 'inline-block',
                          }}
                        />
                        {item.name}
                      </span>
                      <span className="text-xs font-semibold">
                        {valuePrefix}
                        {valueFormatter ? valueFormatter(item.value) : item.value}
                        {valueSuffix}
                      </span>
                    </li>
                  )
                })}
            </ul>
          </div>
        </div>
      )
    }

    if (active && payload?.length) {
      if (Array.isArray(payload)) {
        setTooltipPayload({
          label,
          items: payload.map((entry) => ({
            name: entry.name,
            value: entry.value,
            color: entry.color,
          })),
        })
      }

      return (
        <div
          ref={ref}
          className={cn('rounded-lg border bg-background px-4 py-3 shadow-xl', className)}
        >
          <div className="flex flex-col gap-1">
            <p className="text-sm text-muted-foreground">{label}</p>
            <ul className="flex flex-col gap-2">
              {payload
                .sort((a: any, b: any) => itemSorter?.(a, b) ?? 0)
                .map((entry, index) => {
                  return (
                    <li
                      key={`item-${index}`}
                      className="flex items-center justify-between gap-2 whitespace-nowrap"
                    >
                      <span
                        className="gap-1 flex items-center text-xs"
                        style={{
                          color: entry.color,
                        }}
                      >
                        <span
                          className="bg-current rounded-full"
                          style={{
                            width: 8,
                            height: 8,
                            boxShadow: `0 0 0 2px var(--background)`,
                            display: 'inline-block',
                          }}
                        />
                        {entry.name}
                      </span>
                      <span className="text-xs font-semibold">
                        {valuePrefix}
                        {valueFormatter ? valueFormatter(entry.value) : entry.value}
                        {valueSuffix}
                      </span>
                    </li>
                  )
                })}
            </ul>
          </div>
        </div>
      )
    }

    setTooltipPayload(null)
    return null
  }

  return (
    <Tooltip
      ref={ref}
      cursor={{ stroke: 'var(--muted)', strokeWidth: 1 }}
      content={tooltipContent}
      {...props}
    />
  )
})
ChartTooltip.displayName = 'ChartTooltip'

export {
  // Recharts
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  // Custom components
  Chart,
  ChartTooltip,
}
