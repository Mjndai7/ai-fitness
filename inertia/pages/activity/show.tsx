export default function show({ props: { activity } }: { props: { activity: Activity } }) {
  return (
    <div className="flex justify-between items-center my-8">
      <p>{activity.details}</p>
    </div>
  )
}
