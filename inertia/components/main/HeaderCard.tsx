import { Activity, Dumbbell, Link, Utensils, Flame } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'
import { Button } from '~/components/ui/button'

interface HeaderCardProps {
  isFirstTimeUser?: boolean
  lastLoginTimestamp: number
}

export function HeaderCard({ isFirstTimeUser = true, lastLoginTimestamp }: HeaderCardProps) {
  const calculateStreak = (lastLoginTimestamp: number): number => {
    const now = Date.now();
    const oneDayInMs = 24 * 60 * 60 * 1000;
    const daysSinceLastLogin = Math.floor((now - lastLoginTimestamp) / oneDayInMs);

    if (daysSinceLastLogin <= 1) {
      return Math.floor((now - lastLoginTimestamp) / oneDayInMs) + 1;
    } else {
      return 0;
    }
  };

  return (
    <Card className="w-full bg-gradient-to-br from-[#0d2137] to-[#2e77ae] text-white overflow-hidden">
      <CardHeader className="relative z-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
          <div>
            <CardTitle className="w-full text-2xl sm:text-4xl text-center md:text-left font-bold mb-2">Track Your Daily Activities</CardTitle>
            <p className="text-sm sm:text-lg opacity-90 text-center md:text-left">
              Stay motivated and achieve your fitness goals with our comprehensive tracking system.
            </p>
          </div>
          <div className="flex flex-col items-center bg-white/10 rounded-lg p-3 mt-4 sm:mt-0">
            <Flame className="h-6 w-6 text-orange-400 mb-1" />
            <span className="text-xl sm:text-2xl font-bold">{calculateStreak(lastLoginTimestamp)}</span>
            <span className="text-xs opacity-80">Day Streak</span>
          </div>
        </div>
      </CardHeader>

      {isFirstTimeUser && (
        <CardContent className="relative z-10">
          <p className="mb-4 text-sm opacity-80">New here? Set up your goals to get started:</p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-2">
            <Button asChild variant="secondary" className="w-full bg-white text-[#0d2137] hover:bg-white/90 sm:w-auto">
              <a href="/weight" className="text-decoration-none flex items-center justify-center">
                <Dumbbell className="mr-2 h-4 w-4" />
                Schedule a Session
              </a>
            </Button>
            <Button asChild variant="secondary" className="w-full bg-white text-[#0d2137] hover:bg-white/90 sm:w-auto">
              <a href="/diet" className="text-decoration-none flex items-center justify-center">
                <Utensils className="mr-2 h-4 w-4" />
                Set Diet Goal
              </a>
            </Button>
          </div>
        </CardContent>
      )}

      <div className="absolute bottom-0 right-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
        <Activity className="w-40 sm:w-64 h-40 sm:h-64" />
      </div>
    </Card>
  )
}
