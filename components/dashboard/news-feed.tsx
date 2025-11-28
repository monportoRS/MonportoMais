import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Heart, MessageCircle, Share2, MoreHorizontal } from "lucide-react"

interface NewsPost {
  id: string
  author: {
    name: string
    avatar?: string
    role: string
  }
  content: string
  image?: string
  timestamp: string
  likes: number
  comments: number
}

const newsPosts: NewsPost[] = [
  {
    id: "1",
    author: {
      name: "Comunicação Interna",
      avatar: "/placeholder.svg?height=40&width=40",
      role: "Oficial",
    },
    content:
      "Estamos felizes em anunciar o lançamento do nosso novo produto! Após meses de desenvolvimento, finalmente chegou o momento de apresentar esta inovação ao mercado.",
    image: "/placeholder.svg?height=200&width=400",
    timestamp: "2 horas atrás",
    likes: 24,
    comments: 8,
  },
  {
    id: "2",
    author: {
      name: "RH",
      avatar: "/placeholder.svg?height=40&width=40",
      role: "Recursos Humanos",
    },
    content:
      "Lembrete: As inscrições para o programa de treinamento em liderança estão abertas até sexta-feira. Não percam esta oportunidade de desenvolvimento profissional!",
    timestamp: "4 horas atrás",
    likes: 15,
    comments: 3,
  },
  {
    id: "3",
    author: {
      name: "TI",
      avatar: "/placeholder.svg?height=40&width=40",
      role: "Tecnologia",
    },
    content:
      "Manutenção programada do sistema será realizada no sábado das 8h às 12h. Durante este período, alguns serviços podem ficar indisponíveis.",
    timestamp: "1 dia atrás",
    likes: 8,
    comments: 12,
  },
]

export function NewsFeed() {
  return (
    <div className="space-y-6">
      <h2 className="text-lg lg:text-xl font-semibold">Últimas Notícias</h2>

      {newsPosts.map((post) => (
        <Card key={post.id}>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Avatar className="h-8 w-8 lg:h-10 lg:w-10">
                  <AvatarImage src={post.author.avatar || "/placeholder.svg"} />
                  <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium text-sm lg:text-base">{post.author.name}</div>
                  <div className="text-xs text-gray-500">
                    {post.author.role} • {post.timestamp}
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <p className="text-sm leading-relaxed">{post.content}</p>

            {post.image && (
              <img
                src={post.image || "/placeholder.svg"}
                alt="Post image"
                className="w-full rounded-lg object-cover max-h-48 lg:max-h-64"
              />
            )}

            <div className="flex items-center justify-between pt-2 border-t">
              <div className="flex items-center space-x-2 lg:space-x-4">
                <Button variant="ghost" size="sm" className="text-gray-500 hover:text-red-500 text-xs lg:text-sm">
                  <Heart className="h-3 w-3 lg:h-4 lg:w-4 mr-1" />
                  {post.likes}
                </Button>
                <Button variant="ghost" size="sm" className="text-gray-500 hover:text-blue-500 text-xs lg:text-sm">
                  <MessageCircle className="h-3 w-3 lg:h-4 lg:w-4 mr-1" />
                  {post.comments}
                </Button>
              </div>
              <Button variant="ghost" size="sm" className="text-gray-500 hover:text-green-500">
                <Share2 className="h-3 w-3 lg:h-4 lg:w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
