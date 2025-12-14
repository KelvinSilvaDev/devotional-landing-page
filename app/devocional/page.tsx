"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DevotionalSteps } from "@/components/devotional-steps"
import { BiblicalChatbot } from "@/components/biblical-chatbot"
import { MessageCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function DevotionalPage() {
  const [chatOpen, setChatOpen] = useState(false)

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <DevotionalSteps />
      <Footer />

      {/* Floating Chat Button */}
      {!chatOpen && (
        <Button
          onClick={() => setChatOpen(true)}
          className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full shadow-lg"
          size="icon"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}

      {/* Chat Sidebar */}
      {chatOpen && (
        <div className="fixed bottom-0 right-0 top-0 z-50 w-full md:w-96 bg-background border-l shadow-xl">
          <div className="flex items-center justify-between p-4 border-b">
            <h3 className="font-semibold text-lg">Assistente Bíblico</h3>
            <Button onClick={() => setChatOpen(false)} variant="ghost" size="icon">
              <X className="h-5 w-5" />
            </Button>
          </div>
          <BiblicalChatbot />
        </div>
      )}
    </main>
  )
}
