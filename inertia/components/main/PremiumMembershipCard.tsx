/* eslint-disable unicorn/filename-case */
import { Gift } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'

export function PremiumMembershipCard() {
  return (
    <Card className="w-full md:h-[400px] bg-gradient-to-br from-orange-400 to-orange-600 text-white overflow-hidden relative">
      <div className=" h-auto flex justify-center items-center">
        <div className="mt-[70px]">
        <CardHeader>
        <CardTitle className="text-3xl font-bold flex justify-center items-center">
          <Gift className="mr-2 h-10 w-10" />
          50% off Premium!
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-lg text-center">
          Unlock exclusive features and personalized coaching with our Premium Membership.
        </p>
      <Button variant="secondary" className="bg-white text-orange-500 hover:bg-gray-100 flex justify-center items-center font-bold w-full">
          Upgrade Now
        </Button>
      </CardContent>
        </div>
     
      </div>
     
      <div className="absolute bottom-0 right-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
        <Gift className="w-48 h-48" />
      </div>
    </Card>
  )
}
