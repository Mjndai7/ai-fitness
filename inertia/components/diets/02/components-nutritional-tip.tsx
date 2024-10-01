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
        <div className="flex items-center space-x-2">
          <Apple className="w-6 h-6 text-green-500" />
          <p>
            Eating a variety of colorful fruits and vegetables ensures you get a wide range of
            nutrients.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
