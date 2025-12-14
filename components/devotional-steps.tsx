"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { BookOpen, Headphones, MessageSquare, ChevronRight, ChevronLeft } from "lucide-react"
import { WordStep } from "@/components/devotional/word-step"
import { AudioStep } from "@/components/devotional/audio-step"
import { PrayerStep } from "@/components/devotional/prayer-step"

const steps = [
  { id: 1, name: "Palavra", icon: BookOpen, description: "Leia e medite na Palavra" },
  { id: 2, name: "Áudio", icon: Headphones, description: "Ouça a meditação guiada" },
  { id: 3, name: "Oração", icon: MessageSquare, description: "Converse com Deus" },
]

export function DevotionalSteps() {
  const [currentStep, setCurrentStep] = useState(1)
  const [completedSteps, setCompletedSteps] = useState<number[]>([])

  const handleCompleteStep = () => {
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps([...completedSteps, currentStep])
    }
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* Progress Steps */}
      <div className="mb-12">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const Icon = step.icon
            const isActive = currentStep === step.id
            const isCompleted = completedSteps.includes(step.id)

            return (
              <div key={step.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div
                    className={`flex items-center justify-center w-16 h-16 rounded-full border-2 transition-all ${
                      isCompleted
                        ? "bg-primary border-primary text-primary-foreground"
                        : isActive
                          ? "bg-primary/10 border-primary text-primary"
                          : "bg-muted border-muted-foreground/20 text-muted-foreground"
                    }`}
                  >
                    <Icon className="h-7 w-7" />
                  </div>
                  <div className="mt-2 text-center">
                    <p className={`font-semibold ${isActive ? "text-primary" : "text-muted-foreground"}`}>
                      {step.name}
                    </p>
                    <p className="text-xs text-muted-foreground hidden sm:block">{step.description}</p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-4 ${isCompleted ? "bg-primary" : "bg-muted"}`} />
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Step Content */}
      <Card className="p-8">
        {currentStep === 1 && <WordStep onComplete={handleCompleteStep} />}
        {currentStep === 2 && <AudioStep onComplete={handleCompleteStep} />}
        {currentStep === 3 && <PrayerStep onComplete={handleCompleteStep} />}
      </Card>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-6">
        <Button onClick={handlePreviousStep} disabled={currentStep === 1} variant="outline">
          <ChevronLeft className="h-4 w-4 mr-2" />
          Anterior
        </Button>
        <Button onClick={handleCompleteStep} disabled={currentStep === 3 && completedSteps.includes(3)}>
          {currentStep === 3 ? "Concluir" : "Próximo"}
          <ChevronRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  )
}
