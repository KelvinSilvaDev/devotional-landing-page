"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowRight, Mail } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

export function CTASection() {
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    console.log("[v0] Email submitted:", email)

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    alert(`Parabéns! Você está iniciando sua jornada de 21 dias. Redirecionando para seu primeiro devocional...`)
    setEmail("")
    setIsSubmitting(false)

    setTimeout(() => {
      router.push("/devocional")
    }, 500)
  }

  return (
    <section id="signup-form" className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <Card className="p-12 md:p-16 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-balance">Comece Sua Jornada Hoje</h2>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto text-pretty leading-relaxed">
              Dê o primeiro passo para transformar sua vida espiritual. 21 dias que podem mudar tudo.
            </p>
            <div className="inline-block bg-primary-foreground/10 backdrop-blur px-6 py-3 rounded-full">
              <p className="text-2xl font-bold">21 dias GRÁTIS</p>
              <p className="text-sm text-primary-foreground/80">Depois apenas R$ 4,99/mês</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="Seu melhor e-mail"
                  className="pl-10 h-12 bg-background text-foreground"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="h-12 px-6 bg-accent hover:bg-accent/90 text-accent-foreground gap-2"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Cadastrando..." : "Começar Agora"}
                {!isSubmitting && <ArrowRight className="w-5 h-5" />}
              </Button>
            </div>
            <p className="text-sm text-primary-foreground/80">
              Ao se cadastrar, você será direcionado para seu primeiro devocional
            </p>
          </form>

          <div className="flex flex-wrap justify-center gap-8 pt-8 border-t border-primary-foreground/20">
            <div className="text-center">
              <p className="text-3xl font-bold">10.000+</p>
              <p className="text-sm text-primary-foreground/80">Vidas Transformadas</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold">4.9/5</p>
              <p className="text-sm text-primary-foreground/80">Avaliação Média</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold">R$ 4,99</p>
              <p className="text-sm text-primary-foreground/80">Por Mês Após Teste</p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
