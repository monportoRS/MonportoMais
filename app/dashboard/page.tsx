"use client"

import { QuickAccessCard } from "@/components/dashboard/quick-access-card"
import { BirthdayCard } from "@/components/dashboard/birthday-card"
import { NewsFeed } from "@/components/dashboard/news-feed"
import { useAuth } from "@/contexts/auth-context"
import { FileText, Users, Calendar, BookOpen, BarChart3, Settings, Clock, Mail, Award } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

const quickAccessItems = [
  {
    title: "Solicitações",
    description: "Abrir nova solicitação",
    icon: FileText,
    href: "/solicitacoes",
    color: "bg-blue-500",
  },
  {
    title: "Colaboradores",
    description: "Diretório interno",
    icon: Users,
    href: "/colaboradores",
    color: "bg-green-500",
  },
  {
    title: "Eventos",
    description: "Próximos eventos",
    icon: Calendar,
    href: "/eventos",
    color: "bg-purple-500",
  },
  {
    title: "Conhecimento",
    description: "Base de conhecimento",
    icon: BookOpen,
    href: "/conhecimento",
    color: "bg-orange-500",
  },
  {
    title: "Ponto Eletrônico",
    description: "Registrar ponto",
    icon: Clock,
    href: "/ponto",
    color: "bg-indigo-500",
  },
  {
    title: "Email Corporativo",
    description: "Acessar email",
    icon: Mail,
    href: "/email",
    color: "bg-red-500",
  },
]

const adminItems = [
  {
    title: "Relatórios",
    description: "Dashboards e métricas",
    icon: BarChart3,
    href: "/relatorios",
    color: "bg-teal-500",
  },
  {
    title: "Configurações",
    description: "Configurar sistema",
    icon: Settings,
    href: "/configuracoes",
    color: "bg-gray-500",
  },
]

export default function DashboardPage() {
  const { user } = useAuth()

  const getAccessItems = () => {
    let items = [...quickAccessItems]

    if (user?.role === "admin") {
      items = [...items, ...adminItems]
    }

    return items
  }

  return (
    <div className="p-4 lg:p-6">
      <div className="mb-6">
        <h1 className="text-xl lg:text-2xl font-bold text-gray-900">Olá, {user?.name}! 👋</h1>
        <p className="text-gray-600">Bem-vindo de volta ao portal corporativo</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Conteúdo principal */}
        <div className="lg:col-span-3 order-2 lg:order-1">
          <NewsFeed />
        </div>

        {/* Sidebar direita */}
        <div className="space-y-6 order-1 lg:order-2">
          {/* Cards de acesso rápido */}
          <div>
            <h3 className="font-semibold mb-4">Acesso Rápido</h3>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
              {getAccessItems().map((item, index) => (
                <QuickAccessCard
                  key={index}
                  title={item.title}
                  description={item.description}
                  icon={item.icon}
                  href={item.href}
                  color={item.color}
                />
              ))}
            </div>
          </div>

          {/* Aniversariantes */}
          <BirthdayCard />

          {/* Valores da empresa - visível apenas no dashboard */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center space-x-2">
                <Award className="h-4 w-4 text-blue-500" />
                <span>Nossos Valores</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                  <span className="text-xs font-medium">Excelência</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                  <span className="text-xs font-medium">Inovação</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                  <span className="text-xs font-medium">Transparência</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                  <span className="text-xs font-medium">Colaboração</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
