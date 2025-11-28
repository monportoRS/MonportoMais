import type React from "react"
import { AuthProvider } from "@/contexts/auth-context"
import ClientLayout from "./client-layout"
import "./globals.css"

export const metadata = {
  title: "Intranet Corporativa",
  description: "Portal interno da empresa",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>
        <AuthProvider>
          <ClientLayout>{children}</ClientLayout>
        </AuthProvider>
      </body>
    </html>
  )
}
