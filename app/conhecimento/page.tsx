import { SearchKnowledge } from "@/components/knowledge/search-knowledge"

export default function KnowledgePage() {
  return (
    <div className="p-4 lg:p-6">
      <div className="mb-6">
        <h1 className="text-xl lg:text-2xl font-bold text-gray-900">Base de Conhecimento</h1>
        <p className="text-gray-600">Encontre documentos, vídeos e recursos para seu trabalho</p>
      </div>

      <SearchKnowledge />
    </div>
  )
}
