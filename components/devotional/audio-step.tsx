"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Headphones, Play, Pause, Volume2, Check } from "lucide-react"
import Image from "next/image"

interface AudioStepProps {
  onComplete: () => void
}

type VoiceTone = "calmo" | "energetico" | "reflexivo"

export function AudioStep({ onComplete }: AudioStepProps) {
  const [selectedTone, setSelectedTone] = useState<VoiceTone>("calmo")
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [hasListened, setHasListened] = useState(false)

  const tones = [
    { id: "calmo" as VoiceTone, name: "Calmo", description: "Tom suave e tranquilo" },
    { id: "energetico" as VoiceTone, name: "Energético", description: "Tom motivador" },
    { id: "reflexivo" as VoiceTone, name: "Reflexivo", description: "Tom contemplativo" },
  ]

  const handlePlayPause = () => {
    if (!isPlaying) {
      setIsPlaying(true)
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval)
            setIsPlaying(false)
            setHasListened(true)
            return 100
          }
          return prev + 2
        })
      }, 100)
    } else {
      setIsPlaying(false)
    }
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
          <Headphones className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Meditação Guiada</h2>
          <p className="text-muted-foreground">Ouça a meditação sobre a Palavra</p>
        </div>
      </div>

      {/* Image */}
      <div className="relative w-full h-64 rounded-lg overflow-hidden">
        <Image
          src="/peaceful-meditation-nature-headphones-spiritual.jpg"
          alt="Meditação guiada"
          fill
          className="object-cover"
        />
      </div>

      {/* Voice Tone Selection */}
      <div className="space-y-3">
        <label className="text-sm font-semibold block">Escolha o Tom de Voz</label>
        <div className="grid grid-cols-3 gap-3">
          {tones.map((tone) => (
            <Card
              key={tone.id}
              className={`p-4 cursor-pointer transition-all hover:border-primary hover:shadow-md ${
                selectedTone === tone.id ? "border-primary bg-primary/5 ring-2 ring-primary/20" : ""
              }`}
              onClick={() => setSelectedTone(tone.id)}
            >
              <p className="font-semibold text-sm mb-1">{tone.name}</p>
              <p className="text-xs text-muted-foreground">{tone.description}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Audio Player */}
      <Card className="p-6 space-y-4 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="flex items-center gap-4">
          <Button onClick={handlePlayPause} size="lg" className="w-16 h-16 rounded-full shrink-0">
            {isPlaying ? <Pause className="h-7 w-7" /> : <Play className="h-7 w-7 ml-1" />}
          </Button>
          <div className="flex-1">
            <p className="font-semibold mb-2">A Transformação pela Palavra</p>
            <div className="relative w-full h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-primary transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>{Math.floor(progress / 2)}s</span>
              <span>5:00</span>
            </div>
          </div>
          <Volume2 className="h-5 w-5 text-muted-foreground shrink-0" />
        </div>

        <div className="bg-background/60 p-4 rounded-lg">
          <p className="text-sm text-muted-foreground">
            <strong>Tom selecionado:</strong> {tones.find((t) => t.id === selectedTone)?.name}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Esta meditação guiada vai te ajudar a internalizar a mensagem da Palavra de hoje.
          </p>
        </div>
      </Card>

      <Button onClick={onComplete} disabled={!hasListened} className="w-full" size="lg">
        <Check className="h-5 w-5 mr-2" />
        Concluir Meditação
      </Button>
    </div>
  )
}
