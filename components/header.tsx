"use client"

import { Button } from "@/components/ui/button"
import { BookOpen } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function Header() {
  const pathname = usePathname()
  const isDevotionalPage = pathname === "/devocional"

  const scrollToSignup = () => {
    const ctaSection = document.getElementById("signup-form")
    if (ctaSection) {
      ctaSection.scrollIntoView({ behavior: "smooth", block: "center" })
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold text-foreground">Raízes da Fé</span>
          </Link>
          {isDevotionalPage ? (
            <Link href="/">
              <Button size="lg" variant="outline">
                Voltar ao Início
              </Button>
            </Link>
          ) : (
            <Button size="lg" onClick={scrollToSignup}>
              Começar Jornada
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
