/* eslint-disable unicorn/filename-case */
import { Gift } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'

export function PremiumMembershipCard() {
  return (
    <Card className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white overflow-hidden relative">
      <CardHeader>
        <CardTitle className="text-2xl font-bold flex items-center">
          <Gift className="mr-2 h-6 w-6" />
          50% off Premium
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-lg">
          Unlock exclusive features and personalized coaching with our Premium Membership.
        </p>
        <Button variant="secondary" className="bg-white text-purple-600 hover:bg-gray-100">
          Upgrade Now
        </Button>
      </CardContent>
      <div className="absolute bottom-0 right-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
        <Gift className="w-48 h-48" />
      </div>
    </Card>
  )
}
