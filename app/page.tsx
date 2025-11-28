"use client"

import { useAuth } from "@/contexts/auth-context"
import { LoginForm } from "@/components/auth/login-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Award, FileScan, Megaphone ,PhoneCall, FileText, Clock, HeartPulse } from "lucide-react"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { PublicHeader } from "@/components/layout/PublicHeader"

const publicStats = [
  {
    icon: Building2,
    title: "",
    value: "Chamados TI",
    description: "Experiência consolidada",
    link: "https://chamados.hospitalmonporto.com.br/",
    link_whatts: "https://api.whatsapp.com/send?phone=5553920007819",
    link_description: "WhatsApp"
  },
  {
    icon: HeartPulse,
    title: "",
    value: "Tasy",
    description: "Aplicação Principal",
    link: "https://his.hospitalmonporto.com.br/#/login"
  },
  {
    icon: FileScan,
    title: "",
    value: "Animati/PACS",
    description: "Aplicação para exames de Imagem",
    link: "https://pacs.hospitalmonporto.com.br/login" 
  },
  {
    icon: Megaphone,
    title: "",
    value: "Ouvidoria",
    description: "Ouvidoria Hospital Monporto",
    link: "https://hospitalmonporto.com.br/ouvidoria/"
  },
  {
    icon: PhoneCall,
    title: "",
    value: "Ramais",
    description: "Clique e Veja",
  },
  {
    icon: Clock,
    title: "",
    value: "Ponto - Evartel",
    description: "Sistema Ponto",
    link: "https://app.evartel.com.br/home"
  }
 
]

export default function HomePage() {
  const { user, isLoading } = useAuth();
  const router = useRouter()
  const [showLogin, setShowLogin] = useState(false);

  //  if (!isLoading && !showLogin) {
  //   return (
  //     <div className="min-h-screen">
  //       <PublicHeader onLoginClick={() => setShowLogin(true)} />
  //     </div>
  //   );
  // }
  //   if (!isLoading && showLogin) {
  //   return <LoginForm />;
  // }

  useEffect(() => {
    if (user) {
      router.push("/dashboard")
    }
  }, [user, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  if (user) {
    return null // Redirect será executado
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <PublicHeader onLoginClick={() => setShowLogin(true)} />
      <div className="container mx-auto px-4 py-8">
        {/* Header público */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 flex justify-center">Bem-vindo ao Monporto <h1 className="text-4xl ">+</h1></h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Inovação, qualidade e excelência em cada projeto. Conheça nossa trajetória de sucesso e faça parte do nosso
            time.
          </p>
        </div>

        <div className="grid lg:grid-cols-1 gap-12 items-start">
          {/* Informações públicas */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-semibold mb-6 text-center" >Principais Acessos</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">

                {publicStats.map((stat, index) => {
                  const Icon = stat.icon
                  return (
                    <Card key={index} className="block rounded-2xl transition-colors duration-300 bg-white hover:scale-105 hover:bg-blue-50 border border-gray-200">
                      <CardContent className="p-4 text-center ">
                        <a target="_blank"
                          rel="noopener noreferrer"
                          href={stat.link}

                        >
                          <Icon className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                          <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                          <div className="font-medium text-gray-700 mb-1">{stat.title}</div>
                          <div className="text-sm text-gray-500">{stat.description}</div>

                          {stat.link_whatts && (<a
                            className="text-blue-600 text-sm font-medium hover:underline"
                            href={stat.link_whatts}
                            target="_blank"
                            rel="noopener noreferrer"
                          >    {stat.link_description} </a>)}
                        </a>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Award className="h-5 w-5 text-blue-600" />
                    <span>Nossos Valores</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Excelência</h4>
                        <p className="text-sm text-gray-600">Buscamos sempre a melhor qualidade em tudo que fazemos</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Inovação</h4>
                        <p className="text-sm text-gray-600">Constantemente buscamos novas soluções e melhorias</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Transparência</h4>
                        <p className="text-sm text-gray-600">Mantemos comunicação clara e honesta com todos</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Colaboração</h4>
                        <p className="text-sm text-gray-600">Trabalhamos juntos para alcançar objetivos comuns</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-blue-600" />
                    <span>Código de Conduta</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Respeito Mútuo</h4>
                        <p className="text-sm text-gray-600">Tratamos todos com dignidade e consideração</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Integridade</h4>
                        <p className="text-sm text-gray-600">Agimos com honestidade e ética em todas as situações</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Responsabilidade</h4>
                        <p className="text-sm text-gray-600">
                          Assumimos responsabilidade por nossas ações e resultados
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Confidencialidade</h4>
                        <p className="text-sm text-gray-600">Protegemos informações sensíveis da empresa e clientes</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Missão e Visão</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-blue-600 mb-2">Nossa Missão</h4>
                  <p className="text-gray-600">
                    Fornecer soluções inovadoras e de alta qualidade que superem as expectativas dos nossos clientes,
                    contribuindo para o crescimento sustentável dos negócios.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-blue-600 mb-2">Nossa Visão</h4>
                  <p className="text-gray-600">
                    Ser reconhecida como líder no mercado, sendo referência em inovação, qualidade e excelência no
                    atendimento.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 🔹 Modal simples para o LoginForm */}
          {showLogin && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg shadow-lg p-6 relative w-full max-w-lg">

                <button
                  onClick={() => setShowLogin(false)}
                  className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
                >
                  ✕
                </button>
                <LoginForm />
              </div>
            </div>
          )}
        </div>
      </div>

    </div>
  )
}
