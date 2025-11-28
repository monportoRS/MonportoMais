"use client"

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useAuth } from "@/contexts/auth-context"
import { LogOut, Bell, Search, Menu, X } from "lucide-react"
import { Input } from "@/components/ui/input"

interface HeaderProps {
  isMobileMenuOpen?: boolean
  setIsMobileMenuOpen?: (open: boolean) => void
}

export function Header({ isMobileMenuOpen = false, setIsMobileMenuOpen }: HeaderProps) {
  const { user, logout } = useAuth()

  const getRoleLabel = (role: string) => {
    switch (role) {
      case "admin":
        return "Administrador"
      case "hr":
        return "RH"
      default:
        return "Usuário"
    }
  }

  const handleLogout = () => {
    logout()
    window.location.href = "/"
  }

  const toggleMobileMenu = () => {
    if (setIsMobileMenuOpen) {
      setIsMobileMenuOpen(!isMobileMenuOpen)
    }
  }

  return (
    <header className="bg-white border-b border-gray-200 px-4 lg:px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {/* Mobile menu button */}
          <button onClick={toggleMobileMenu} className="lg:hidden p-2 rounded-md hover:bg-gray-100">
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          <h1 className="text-xl lg:text-2xl font-bold text-blue-600">
            <span className="hidden sm:inline">Intranet Corporativa</span>
            <span className="sm:hidden">Intranet</span>
          </h1>
        </div>

        {/* Desktop search */}
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input placeholder="Buscar na intranet..." className="pl-10" />
          </div>
        </div>

        <div className="flex items-center space-x-2 lg:space-x-4">
          {/* Mobile search button */}
          <Button variant="ghost" size="icon" className="md:hidden">
            <Search className="h-5 w-5" />
          </Button>

          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5" />
          </Button>

          <div className="hidden sm:flex items-center space-x-3">
            <Avatar className="h-8 w-8">
              {/* <AvatarImage src={user?.avatar || "/placeholder.svg"} /> */}
              <AvatarFallback>{user?.nome?.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="text-sm">
              <div className="font-medium">{user?.nome}</div>
              <div className="text-gray-500">{getRoleLabel(user?.perfis[0] || "")}</div>
            </div>
          </div>

          <Button variant="ghost" size="icon" onClick={handleLogout}>
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Mobile search bar */}
      <div className="md:hidden mt-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input placeholder="Buscar na intranet..." className="pl-10" />
        </div>
      </div>
    </header>
  )
}
