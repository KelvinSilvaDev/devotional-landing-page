"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { BookOpen, Check } from "lucide-react"
import Image from "next/image"

interface WordStepProps {
  onComplete: () => void
}

export function WordStep({ onComplete }: WordStepProps) {
  const [reflection, setReflection] = useState("")
  const [hasRead, setHasRead] = useState(false)

  const devotionalContent = {
    title: "A Transformação pela Palavra",
    verse:
      '"Não se amoldem ao padrão deste mundo, mas transformem-se pela renovação da sua mente, para que sejam capazes de experimentar e comprovar a boa, agradável e perfeita vontade de Deus."',
    reference: "Romanos 12:2",
    reflection: `Como novos convertidos, vocês estão iniciando uma jornada de transformação. Assim como uma lagarta se transforma em borboleta, Deus está trabalhando em suas vidas através da renovação da mente.

A Palavra de Deus é o alimento que nutre essa transformação. Cada vez que você lê, medita e aplica as Escrituras, está permitindo que o Espírito Santo renove seus pensamentos, valores e desejos.

Hoje, reflita: Em que área da sua vida você precisa de renovação? Que padrões do mundo você precisa abandonar para abraçar a vontade de Deus?`,
    questions: [
      "O que mais me chamou atenção neste versículo?",
      "Como posso aplicar isso na minha vida hoje?",
      "Qual área da minha vida precisa de renovação?",
    ],
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
          <BookOpen className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">{devotionalContent.title}</h2>
          <p className="text-muted-foreground">Leia e reflita sobre a Palavra de Deus</p>
        </div>
      </div>

      {/* Image */}
      <div className="relative w-full h-64 rounded-lg overflow-hidden">
        <Image
          src="/peaceful-bible-reading-morning-light-transformatio.jpg"
          alt="Leitura bíblica"
          fill
          className="object-cover"
        />
      </div>

      {/* Verse */}
      <div className="bg-primary/5 p-6 rounded-lg border-l-4 border-primary">
        <p className="text-lg italic mb-2">{devotionalContent.verse}</p>
        <p className="text-sm font-semibold text-primary">{devotionalContent.reference}</p>
      </div>

      {/* Reflection */}
      <div className="prose prose-sm max-w-none">
        {devotionalContent.reflection.split("\n\n").map((paragraph, index) => (
          <p key={index} className="text-muted-foreground leading-relaxed mb-4">
            {paragraph}
          </p>
        ))}
      </div>

      {/* Mark as Read */}
      <div className="flex items-center gap-2 p-4 bg-muted/50 rounded-lg">
        <input
          type="checkbox"
          id="hasRead"
          checked={hasRead}
          onChange={(e) => setHasRead(e.target.checked)}
          className="h-4 w-4 accent-primary"
        />
        <label htmlFor="hasRead" className="text-sm font-medium cursor-pointer">
          Li e refleti sobre esta passagem
        </label>
      </div>

      {/* Personal Reflection */}
      <div className="space-y-3">
        <label className="text-sm font-semibold block">Suas Reflexões Pessoais</label>
        <p className="text-xs text-muted-foreground">Escreva seus pensamentos sobre o que Deus falou com você hoje:</p>
        <Textarea
          value={reflection}
          onChange={(e) => setReflection(e.target.value)}
          placeholder="O que Deus está falando comigo hoje..."
          className="min-h-32"
        />
      </div>

      <Button onClick={onComplete} disabled={!hasRead} className="w-full" size="lg">
        <Check className="h-5 w-5 mr-2" />
        Concluir Leitura
      </Button>
    </div>
  )
}
