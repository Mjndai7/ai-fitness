export default function ActivityShow({ activity }: any) {
  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold">Activity Details</h1>
      <p>
        <strong>Category:</strong> {activity.category}
      </p>
      <p>
        <strong>Details:</strong> {activity.details}
      </p>
      <p>
        <strong>Created At:</strong> {activity.createdAt}
      </p>
    </div>
  )
}
