import { NewsFeed } from "@/components/dashboard/news-feed"

export default function NewsPage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Notícias da Empresa</h1>
        <p className="text-gray-600">Fique por dentro das últimas novidades e comunicados</p>
      </div>

      <div className="max-w-2xl">
        <NewsFeed />
      </div>
    </div>
  )
}
