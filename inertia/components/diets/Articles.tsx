// ~/components/sections/Articles.tsx
export default function Articles() {
  const articles = [
    { title: 'The Benefits of Intermittent Fasting', author: 'John Doe', date: 'Sep 2, 2024' },
    { title: 'How to Create a Balanced Diet', author: 'Jane Smith', date: 'Aug 30, 2024' },
    { title: 'Top 10 Dieting Mistakes', author: 'Mary Johnson', date: 'Aug 25, 2024' },
    // Add more articles as needed
  ]

  return (
    <div className="space-y-4">
      {articles.map((article) => (
        <div key={article.title} className="bg-white p-4 rounded-xl shadow-md">
          <h4 className="text-xl font-semibold">{article.title}</h4>
          <p className="text-gray-600">
            By {article.author} - {article.date}
          </p>
        </div>
      ))}
    </div>
  )
}
