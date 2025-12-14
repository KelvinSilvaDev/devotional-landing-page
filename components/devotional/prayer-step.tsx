"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { MessageSquare, Check, Sparkles, Heart } from "lucide-react"
import Image from "next/image"

interface PrayerStepProps {
  onComplete: () => void
}

export function PrayerStep({ onComplete }: PrayerStepProps) {
  const [prayer, setPrayer] = useState("")
  const [hasPrayed, setHasPrayed] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const prayerPrompts = [
    "Agradeça a Deus por algo específico hoje",
    "Peça sabedoria para aplicar o que aprendeu",
    "Interceda por alguém que precisa de renovação",
    "Confesse áreas que precisam de transformação",
  ]

  const handleComplete = () => {
    setShowSuccess(true)
    setTimeout(() => {
      onComplete()
    }, 1500)
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
          <MessageSquare className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Momento de Oração</h2>
          <p className="text-muted-foreground">Fale com Deus sobre o que você aprendeu</p>
        </div>
      </div>

      {/* Image */}
      <div className="relative w-full h-64 rounded-lg overflow-hidden">
        <Image
          src="/peaceful-prayer-hands-folded-morning-light.jpg"
          alt="Momento de oração"
          fill
          className="object-cover"
        />
      </div>

      {/* Prayer Guide */}
      <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/10 border-primary/20">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          Guia de Oração
        </h3>
        <p className="text-sm text-muted-foreground mb-4">Use estes prompts para iniciar sua conversa com Deus:</p>
        <ul className="space-y-2">
          {prayerPrompts.map((prompt, index) => (
            <li key={index} className="flex items-start gap-2 text-sm">
              <span className="text-primary mt-1">•</span>
              <span>{prompt}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Prayer Template */}
      <div className="space-y-3">
        <label className="text-sm font-semibold block">Sua Oração Pessoal</label>
        <p className="text-xs text-muted-foreground">
          Escreva sua oração abaixo. Este é um momento particular entre você e Deus.
        </p>
        <Textarea
          value={prayer}
          onChange={(e) => setPrayer(e.target.value)}
          placeholder="Querido Deus, hoje aprendi que..."
          className="min-h-40"
        />
      </div>

      {/* Mark as Prayed */}
      <div className="flex items-center gap-2 p-4 bg-muted/50 rounded-lg">
        <input
          type="checkbox"
          id="hasPrayed"
          checked={hasPrayed}
          onChange={(e) => setHasPrayed(e.target.checked)}
          className="h-4 w-4 accent-primary"
        />
        <label htmlFor="hasPrayed" className="text-sm font-medium cursor-pointer">
          Concluí meu momento de oração
        </label>
      </div>

      {/* Bible Verse */}
      <Card className="p-4 bg-muted/50">
        <p className="text-sm italic">
          "Não andem ansiosos por coisa alguma, mas em tudo, pela oração e súplicas, e com ação de graças, apresentem
          seus pedidos a Deus."
        </p>
        <p className="text-xs font-semibold text-primary mt-2">Filipenses 4:6</p>
      </Card>

      {showSuccess ? (
        <Card className="p-8 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground text-center animate-in zoom-in duration-300">
          <Heart className="h-16 w-16 mx-auto mb-4 animate-pulse" />
          <h3 className="text-2xl font-bold mb-2">Devocional Concluído!</h3>
          <p className="text-primary-foreground/90">Que Deus abençoe sua jornada</p>
        </Card>
      ) : (
        <Button onClick={handleComplete} disabled={!hasPrayed} className="w-full" size="lg">
          <Check className="h-5 w-5 mr-2" />
          Concluir Devocional
        </Button>
      )}
    </div>
  )
}
