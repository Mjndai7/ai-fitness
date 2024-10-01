import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'
import { BarChart, User, Droplet } from 'lucide-react' // Import icons

export function Macronutrients({ macros }) {
  return (
    <Card className="w-full w-full shadow-xl rounded-2xl">
      <CardHeader>
        <CardTitle className=" text-2xl font-bold">Macronutrients</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center">
              <BarChart className="w-5 h-5 text-blue-500 mr-2" />
              <span className="text-lg font-medium text-gray-700">Carbs:</span>
            </div>
            <div className="text-lg text-gray-600">{macros.carbs}%</div>
          </div>
          <div className="flex w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="bg-blue-400 rounded" style={{ width: `${macros.carbs}%` }}></div>
          </div>

          <div className="flex items-center justify-between py-2">
            <div className="flex items-center">
              <User className="w-5 h-5 text-red-500 mr-2" />
              <span className="text-lg font-medium text-gray-700">Protein:</span>
            </div>
            <div className="text-lg text-gray-600">{macros.protein}%</div>
          </div>
          <div className="flex w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="bg-red-400 rounded" style={{ width: `${macros.protein}%` }}></div>
          </div>

          <div className="flex items-center justify-between py-2">
            <div className="flex items-center">
              <Droplet className="w-5 h-5 text-yellow-500 mr-2" />
              <span className="text-lg font-medium text-gray-700">Fats:</span>
            </div>
            <div className="text-lg text-gray-600">{macros.fats}%</div>
          </div>
          <div className="flex w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="bg-yellow-400 rounded" style={{ width: `${macros.fats}%` }}></div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
