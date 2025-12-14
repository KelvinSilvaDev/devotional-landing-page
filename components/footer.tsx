import { BookOpen } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted/30 py-12 px-4 border-t border-border">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold text-foreground">Raízes da Fé</span>
          </div>

          <div className="text-center md:text-right space-y-2">
            <p className="text-muted-foreground">{"Firmados na Palavra, crescendo em Cristo"}</p>
            <p className="text-sm text-muted-foreground">© 2025 Raízes da Fé. Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
