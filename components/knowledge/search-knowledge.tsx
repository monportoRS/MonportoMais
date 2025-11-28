"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, FileText, Video, LinkIcon } from "lucide-react"

interface KnowledgeItem {
  id: string
  title: string
  description: string
  type: "document" | "video" | "link"
  category: string
  tags: string[]
  author: string
  updatedAt: string
}

const knowledgeBase: KnowledgeItem[] = [
  {
    id: "1",
    title: "Manual de Onboarding",
    description: "Guia completo para novos colaboradores com todos os processos e informações necessárias.",
    type: "document",
    category: "RH",
    tags: ["onboarding", "novos-funcionarios", "processos"],
    author: "Maria Santos",
    updatedAt: "2024-03-01",
  },
  {
    id: "2",
    title: "Políticas de Segurança da Informação",
    description: "Diretrizes e boas práticas para manter a segurança dos dados da empresa.",
    type: "document",
    category: "TI",
    tags: ["seguranca", "politicas", "dados"],
    author: "Carlos Admin",
    updatedAt: "2024-02-28",
  },
  {
    id: "3",
    title: "Treinamento em Vendas - Módulo 1",
    description: "Vídeo explicativo sobre técnicas de vendas e relacionamento com clientes.",
    type: "video",
    category: "Vendas",
    tags: ["vendas", "treinamento", "clientes"],
    author: "João Silva",
    updatedAt: "2024-02-25",
  },
  {
    id: "4",
    title: "Portal do Colaborador",
    description: "Link para acessar benefícios, holerites e informações pessoais.",
    type: "link",
    category: "RH",
    tags: ["beneficios", "holerite", "portal"],
    author: "Sistema",
    updatedAt: "2024-03-01",
  },
]

export function SearchKnowledge() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredItems, setFilteredItems] = useState(knowledgeBase)

  const handleSearch = () => {
    if (!searchTerm.trim()) {
      setFilteredItems(knowledgeBase)
      return
    }

    const filtered = knowledgeBase.filter(
      (item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase()),
    )

    setFilteredItems(filtered)
  }

  const getIcon = (type: string) => {
    switch (type) {
      case "document":
        return FileText
      case "video":
        return Video
      case "link":
        return LinkIcon
      default:
        return FileText
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "document":
        return "bg-blue-100 text-blue-800"
      case "video":
        return "bg-red-100 text-red-800"
      case "link":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex space-x-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Buscar na base de conhecimento..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSearch()}
            className="pl-10"
          />
        </div>
        <Button onClick={handleSearch}>Buscar</Button>
      </div>

      <div className="grid gap-4">
        {filteredItems.map((item) => {
          const Icon = getIcon(item.type)

          return (
            <Card key={item.id} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <Icon className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="secondary" className={getTypeColor(item.type)}>
                          {item.type === "document" ? "Documento" : item.type === "video" ? "Vídeo" : "Link"}
                        </Badge>
                        <Badge variant="outline">{item.category}</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <p className="text-gray-600 mb-3">{item.description}</p>

                <div className="flex flex-wrap gap-1 mb-3">
                  {item.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      #{tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex justify-between text-xs text-gray-500">
                  <span>Por: {item.author}</span>
                  <span>Atualizado: {new Date(item.updatedAt).toLocaleDateString("pt-BR")}</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">Nenhum resultado encontrado para "{searchTerm}"</p>
        </div>
      )}
    </div>
  )
}
