import { useForm } from '@inertiajs/react'
import { ActivityField } from '~/components/ActivityField'

export default function ActivityEdit({ activity }: any) {
  const { data, setData, put, processing } = useForm({
    category: activity.category,
    details: activity.details,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    put(`/activity/${activity.id}`)
  }

  return (
    <form onSubmit={handleSubmit} className="p-4 max-w-md mx-auto">
      <h1 className="text-xl mb-4 font-bold">Edit Activity</h1>
      <ActivityField data={data} setData={setData} />
      <button type="submit" className="btn btn-primary mt-4" disabled={processing}>
        Update
      </button>
    </form>
  )
}
