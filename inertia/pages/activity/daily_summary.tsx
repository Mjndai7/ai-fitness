export default function DailySummary({ summary, date, meta }: any) {
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Summary for {date}</h1>
      <table className="w-full border">
        <thead>
          <tr>
            <th>Category</th>
            <th>Details</th>
            <th>Diet</th>
            <th>Challenge</th>
          </tr>
        </thead>
        <tbody>
          {summary.map((item: any) => (
            <tr key={item.id} className="border-t">
              <td>{item.category}</td>
              <td>{item.details}</td>
              <td>{item.diet}</td>
              <td>{item.challenge}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4">
        {/* Pagination */}
        {meta?.links?.map((link: any) => (
          <a key={link.label} href={link.url || ''} className="mx-1">
            {link.label}
          </a>
        ))}
      </div>
    </div>
  )
}
