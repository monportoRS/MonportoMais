import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Cake } from "lucide-react"

interface BirthdayPerson {
  id: string
  name: string
  avatar?: string
  date: string
  department: string
}

const birthdayPeople: BirthdayPerson[] = [
  {
    id: "1",
    name: "Ana Costa",
    avatar: "/placeholder.svg?height=32&width=32",
    date: "15/03",
    department: "Marketing",
  },
  {
    id: "2",
    name: "Pedro Lima",
    avatar: "/placeholder.svg?height=32&width=32",
    date: "22/03",
    department: "Vendas",
  },
  {
    id: "3",
    name: "Julia Mendes",
    avatar: "/placeholder.svg?height=32&width=32",
    date: "28/03",
    department: "TI",
  },
]

export function BirthdayCard() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm flex items-center space-x-2">
          <Cake className="h-4 w-4 text-pink-500" />
          <span>Aniversariantes do Mês</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {birthdayPeople.map((person) => (
          <div key={person.id} className="flex items-center space-x-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={person.avatar || "/placeholder.svg"} />
              <AvatarFallback className="text-xs">{person.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="text-sm font-medium">{person.name}</div>
              <div className="text-xs text-gray-500">{person.department}</div>
            </div>
            <div className="text-xs text-pink-600 font-medium">{person.date}</div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
