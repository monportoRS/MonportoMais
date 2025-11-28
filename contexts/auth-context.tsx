"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { loginService } from "@/lib/api/auth-service";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  nome?: string;
  perfis: string[];
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (name: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function login(name: string, password: string) {
    setIsLoading(true);
    console.log('hHAHAHAH', name + password)
    const data = await loginService(name, password);
    setIsLoading(false);

    if (data?.token) {
      const user = data;
      console.log('DATAAA', user.usuario)
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));
      setUser(data.usuario);
      return true;
    }

    return false;
  }

  function logout() {
    localStorage.removeItem("token");
    setUser(null);
  }

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      // opcional: validar token na API
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth deve ser usado dentro de AuthProvider");
  return ctx;
};


// "use client"

// import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
// import type { User, AuthContextType } from "@/types/auth"

// const AuthContext = createContext<AuthContextType | undefined>(undefined)

// // Mock users para demonstração
// const mockUsers: (User & { password: string })[] = [
//   {
//     id: "1",
//     name: "João Silva",
//     email: "joao@empresa.com",
//     password: "123456",
//     role: "user",
//     avatar: "/placeholder.svg?height=40&width=40",
//     department: "Vendas",
//   },
//   {
//     id: "2",
//     name: "Maria Santos",
//     email: "maria@empresa.com",
//     password: "123456",
//     role: "hr",
//     avatar: "/placeholder.svg?height=40&width=40",
//     department: "Recursos Humanos",
//   },
//   {
//     id: "3",
//     name: "Carlos Admin",
//     email: "admin@empresa.com",
//     password: "123456",
//     role: "admin",
//     avatar: "/placeholder.svg?height=40&width=40",
//     department: "TI",
//   },
// ]

// export function AuthProvider({ children }: { children: ReactNode }) {
//   const [user, setUser] = useState<User | null>(null)
//   const [isLoading, setIsLoading] = useState(true)

//   useEffect(() => {
//     // Verificar se há usuário logado no localStorage
//     if (typeof window !== "undefined") {
//       const savedUser = localStorage.getItem("user")
//       if (savedUser) {
//         try {
//           setUser(JSON.parse(savedUser))
//         } catch (error) {
//           console.error("Erro ao carregar usuário:", error)
//           localStorage.removeItem("user")
//         }
//       }
//     }
//     setIsLoading(false)
//   }, [])

//   const login = async (email: string, password: string): Promise<boolean> => {
//     setIsLoading(true)

//     // Simular delay de API
//     await new Promise((resolve) => setTimeout(resolve, 1000))

//     const foundUser = mockUsers.find((u) => u.email === email && u.password === password)

//     if (foundUser) {
//       const { password: _, ...userWithoutPassword } = foundUser
//       setUser(userWithoutPassword)
//       if (typeof window !== "undefined") {
//         localStorage.setItem("user", JSON.stringify(userWithoutPassword))
//       }
//       setIsLoading(false)
//       return true
//     }

//     setIsLoading(false)
//     return false
//   }

//   const logout = () => {
//     setUser(null)
//     if (typeof window !== "undefined") {
//       localStorage.removeItem("user")
//     }
//   }

//   return <AuthContext.Provider value={{ user, login, logout, isLoading }}>{children}</AuthContext.Provider>
// }

// export function useAuth() {
//   const context = useContext(AuthContext)
//   if (context === undefined) {
//     throw new Error("useAuth must be used within an AuthProvider")
//   }
//   return context
// }
