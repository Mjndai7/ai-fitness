import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card'
import { BarChart, User, Droplet } from 'lucide-react' // Import icons
import { RadialBarChart, RadialBar, ResponsiveContainer } from 'recharts'

export function Macronutrients({ macros }) {
  const data = [
    { name: 'Carbs', value: macros.carbs, fill: '#60A5FA' },
    { name: 'Protein', value: macros.protein, fill: '#F87171' },
    { name: 'Fats', value: macros.fats, fill: '#FBBF24' },
  ]

  return (
    <Card className="w-full shadow-xl rounded-2xl">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Macronutrients</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-4">
          {data.map((item, index) => (
            <div key={index} className="flex flex-col items-center">
              <ResponsiveContainer width={150} height={150}>
                <RadialBarChart
                  cx="50%"
                  cy="50%"
                  innerRadius="70%"
                  outerRadius="100%"
                  barSize={10}
                  data={[item]}
                >
                  <RadialBar minAngle={15} background clockWise dataKey="value" />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="flex col gap-2 items-center justify-center">
                <div className="">
                  {item.name === 'Carbs' && <BarChart className="w-10 h-10 text-blue-500 mb-2" />}
                  {item.name === 'Protein' && <User className="w-10 h-10 text-red-500 mb-2" />}
                  {item.name === 'Fats' && <Droplet className="w-10 h-10 text-yellow-500 mb-2" />}
                </div>
                <div className="">
                <span className="mt-2 text-lg font-medium text-gray-700">{item.name}</span>
                <div className="text-lg text-gray-600">{item.value}%</div>
                </div>
              </div>
              
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
