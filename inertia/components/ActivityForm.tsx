import { useState } from 'react'
import { useForm } from '@inertiajs/react'
import { Button } from "~/components/ui/button"
import { Input } from "~/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select"
import { Textarea } from "~/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card"

interface FormData {
  category: 'diet' | 'exercise' | 'calories'
  details: string
  meta: string
}

interface ActivityFormProps {
  onSubmit: (data: FormData) => void
}

export function ActivityForm({ onSubmit }: ActivityFormProps) {
  const [isLoading, setIsLoading] = useState(false)

  const { data, setData, reset, errors } = useForm<FormData>({
    category: 'diet',
    details: '',
    meta: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    let details = data.details
    let meta = data.meta

    // Move extra data to meta based on category
    if (data.category === 'diet' && !data.details.toLowerCase().includes('first meal')) {
      meta += `First meal: ${data.details}`
      details = 'Planned first meal'
    } else if (data.category === 'exercise' && !data.details.toLowerCase().includes('first exercise')) {
      meta += `First exercise: ${data.details}`
      details = 'Planned first exercise'
    } else if (data.category === 'calories') {
      meta += `Calories to burn: ${data.details}`
      details = 'Set calorie burn goal'
    }

    onSubmit({ ...data, details, meta })
    setIsLoading(false)
    reset()
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Record Your First Activity</CardTitle>
        <CardDescription>Let's get started on your fitness journey!</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700">Activity Type</label>
            <Select
              value={data.category}
              onValueChange={(value: 'diet' | 'exercise' | 'calories') => setData('category', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select an activity type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="diet">Plan First Meal</SelectItem>
                <SelectItem value="exercise">Set First Exercise</SelectItem>
                <SelectItem value="calories">Set Calorie Burn Goal</SelectItem>
              </SelectContent>
            </Select>
            {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category}</p>}
          </div>
          <div>
            <label htmlFor="details" className="block text-sm font-medium text-gray-700">Details</label>
            <Textarea
              id="details"
              value={data.details}
              onChange={e => setData('details', e.target.value)}
              className="mt-1 block w-full"
              rows={3}
              placeholder={
                data.category === 'diet' ? "Describe your planned first meal" :
                data.category === 'exercise' ? "Describe your planned first exercise" :
                "Enter the number of calories you aim to burn"
              }
            />
            {errors.details && <p className="mt-1 text-sm text-red-600">{errors.details}</p>}
          </div>
          <div>
            <label htmlFor="meta" className="block text-sm font-medium text-gray-700">Additional Information (Optional)</label>
            <Input
              id="meta"
              value={data.meta}
              onChange={e => setData('meta', e.target.value)}
              className="mt-1 block w-full"
              placeholder="Any extra details you'd like to add"
            />
          </div>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? 'Submitting...' : 'Submit Activity'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

