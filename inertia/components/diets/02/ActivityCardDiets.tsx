/* eslint-disable unicorn/filename-case */
// eslint-disable-next-line unicorn/filename-case
import { Activity } from 'lucide-react'
import { Card, CardHeader, CardTitle } from '~/components/ui/card'

export function HeaderCardDiet() {
  return (
    <Card className="bg-gradient-to-br from-[#0d2137] to-[#2e77ae] text-white overflow-hidden relative md:h-[230px]">
      <CardHeader className="relative z-10">
        <CardTitle className="text-3xl font-bold mb-2">Track Your Daily Activities</CardTitle>
        <p className="text-lg opacity-90">
          Stay motivated and achieve your fitness goals with our comprehensive tracking system.
        </p>
      </CardHeader>
      <div className="absolute bottom-0 right-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
        <Activity className="w-64 h-64" />
      </div>
    </Card>
  )
}
