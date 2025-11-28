"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useAuth } from "@/contexts/auth-context"
import { Home, Users, FileText, BookOpen, Settings, Calendar, BarChart3, UserCheck } from "lucide-react"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"

const menuItems = [
  { icon: Home, label: "Dashboard", href: "/dashboard", roles: ["user", "hr", "admin"] },
  { icon: FileText, label: "Notícias", href: "/noticias", roles: ["user", "hr", "admin"] },
  { icon: BookOpen, label: "Base de Conhecimento", href: "/conhecimento", roles: ["user", "hr", "admin"] },
  { icon: Calendar, label: "Eventos", href: "/eventos", roles: ["user", "hr", "admin"] },
  { icon: Users, label: "Colaboradores", href: "/colaboradores", roles: ["hr", "admin"] },
  { icon: UserCheck, label: "RH", href: "/rh", roles: ["user", "hr", "admin"] },
  { icon: BarChart3, label: "Relatórios", href: "/relatorios", roles: ["admin"] },
  { icon: Settings, label: "Configurações", href: "/configuracoes", roles: ["admin"] },
]

interface SidebarProps {
  isMobileMenuOpen?: boolean
  setIsMobileMenuOpen?: (open: boolean) => void
}

export function Sidebar({ isMobileMenuOpen = false, setIsMobileMenuOpen }: SidebarProps) {
  const pathname = usePathname()
  const { user } = useAuth()

  const filteredMenuItems = menuItems.filter((item) => item.roles.includes(user?.role || "user"))

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 bg-gray-50 border-r border-gray-200 min-h-screen">
        <nav className="p-4 space-y-2">
          {filteredMenuItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  isActive ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
                )}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* Mobile Sidebar */}
      <aside
        className={cn(
          "lg:hidden fixed inset-y-0 left-0 z-50 w-64 bg-gray-50 border-r border-gray-200 transform transition-transform duration-300 ease-in-out",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="p-4">
          {/* User info on mobile */}
          <div className="flex items-center space-x-3 mb-6 p-3 bg-white rounded-lg animate-fade-in">
            <Avatar className="h-10 w-10">
              <AvatarImage src={user?.avatar || "/placeholder.svg"} />
              <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="text-sm">
              <div className="font-medium">{user?.name}</div>
              <div className="text-gray-500">
                {user?.perfis[0] === "admin" ? "Administrador" : user?.role === "hr" ? "RH" : "Usuário"}
              </div>
            </div>
          </div>

          <nav className="space-y-2">
            {filteredMenuItems.map((item, index) => {
              const Icon = item.icon
              const isActive = pathname === item.href

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen?.(false)}
                  className={cn(
                    "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors animate-fade-in",
                    isActive ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
                  )}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </nav>
        </div>
      </aside>
    </>
  )
}
