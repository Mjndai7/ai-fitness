/* eslint-disable unicorn/filename-case */
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'
import { Apple } from 'lucide-react'

export function NutritionalTip() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Nutritional Tip of the Day</CardTitle>
      </CardHeader>
      <CardContent>
      <Apple className="w-8 h-8 text-green-500 m-2 rounded-[30px] bg-green-200 p-1" />
        <div className="flex items-center space-x-2">
          
          <p>
            Eating a variety of colorful fruits and vegetables ensures you get a wide range of
            nutrients.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
