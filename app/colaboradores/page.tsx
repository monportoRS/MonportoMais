"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Mail, Phone } from "lucide-react"
import { useState } from "react"

interface Employee {
  id: string
  name: string
  email: string
  phone: string
  department: string
  role: string
  avatar?: string
}

const employees: Employee[] = [
  {
    id: "1",
    name: "João Silva",
    email: "joao@empresa.com",
    phone: "(11) 99999-0001",
    department: "Vendas",
    role: "Vendedor",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "2",
    name: "Maria Santos",
    email: "maria@empresa.com",
    phone: "(11) 99999-0002",
    department: "Recursos Humanos",
    role: "Analista de RH",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "3",
    name: "Carlos Admin",
    email: "admin@empresa.com",
    phone: "(11) 99999-0003",
    department: "TI",
    role: "Administrador",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "4",
    name: "Ana Costa",
    email: "ana@empresa.com",
    phone: "(11) 99999-0004",
    department: "Marketing",
    role: "Coordenadora",
    avatar: "/placeholder.svg?height=40&width=40",
  },
]

export default function EmployeesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredEmployees, setFilteredEmployees] = useState(employees)

  const handleSearch = () => {
    if (!searchTerm.trim()) {
      setFilteredEmployees(employees)
      return
    }

    const filtered = employees.filter(
      (employee) =>
        employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.role.toLowerCase().includes(searchTerm.toLowerCase()),
    )

    setFilteredEmployees(filtered)
  }

  return (
    <div className="p-4 lg:p-6">
      <div className="mb-6">
        <h1 className="text-xl lg:text-2xl font-bold text-gray-900">Diretório de Colaboradores</h1>
        <p className="text-gray-600">Encontre informações de contato dos colaboradores</p>
      </div>

      <div className="mb-6 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Buscar colaborador..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSearch()}
            className="pl-10"
          />
        </div>
        <Button onClick={handleSearch} className="sm:w-auto">
          Buscar
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredEmployees.map((employee) => (
          <Card key={employee.id}>
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={employee.avatar || "/placeholder.svg"} />
                  <AvatarFallback>{employee.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <CardTitle className="text-base lg:text-lg truncate">{employee.name}</CardTitle>
                  <p className="text-sm text-gray-600 truncate">{employee.role}</p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-3">
              <Badge variant="secondary" className="text-xs">
                {employee.department}
              </Badge>

              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm">
                  <Mail className="h-4 w-4 text-gray-400 flex-shrink-0" />
                  <span className="truncate">{employee.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Phone className="h-4 w-4 text-gray-400 flex-shrink-0" />
                  <span>{employee.phone}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredEmployees.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">Nenhum colaborador encontrado para "{searchTerm}"</p>
        </div>
      )}
    </div>
  )
}
