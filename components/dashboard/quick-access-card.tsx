import { Card, CardContent } from "@/components/ui/card"
import type { LucideIcon } from "lucide-react"

interface QuickAccessCardProps {
  title: string
  description: string
  icon: LucideIcon
  href: string
  color: string
}

export function QuickAccessCard({ title, description, icon: Icon, href, color }: QuickAccessCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer">
      <CardContent className="p-3 lg:p-4">
        <div className="flex items-start space-x-2 lg:space-x-3">
          <div className={`p-1.5 lg:p-2 rounded-lg ${color}`}>
            <Icon className="h-4 w-4 lg:h-5 lg:w-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-xs lg:text-sm truncate">{title}</h3>
            <p className="text-xs text-gray-500 mt-1 line-clamp-2 lg:line-clamp-none">{description}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
