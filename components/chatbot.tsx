"use client"

import type React from "react"

import { useState } from "react"
import { Mic, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { VoiceAgent } from "./voice-agent"
import { ThemeToggle } from "./theme-toggle"

interface ChatMessage {
  id: string
  content: string
  sender: "user" | "bot"
}

export function Chatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "1", content: "Hello! How can I help you today?", sender: "bot" },
  ])
  const [inputValue, setInputValue] = useState("")
  const [showVoiceAgent, setShowVoiceAgent] = useState(false)

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: inputValue,
      sender: "user",
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")

    // Simulate bot response
    setTimeout(() => {
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: "Thanks for your message! I'm here to assist you.",
        sender: "bot",
      }
      setMessages((prev) => [...prev, botMessage])
    }, 1000)
  }

  const toggleVoiceAgent = () => {
    setShowVoiceAgent(!showVoiceAgent)
  }

  return (
    <div className="relative h-[600px] w-full max-w-md mx-auto">
      {showVoiceAgent ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="w-full max-w-4xl h-[80vh] max-h-[600px] relative">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleVoiceAgent}
              className="absolute right-2 top-2 z-10 text-white hover:bg-white/10 rounded-full"
            >
              <span className="sr-only">Close</span>
              <X className="h-5 w-5" />
            </Button>
            <VoiceAgent onClose={toggleVoiceAgent} />
          </div>
        </div>
      ) : (
        <Card className="h-full flex flex-col">
          <CardContent className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`max-w-[80%] p-3 rounded-lg ${
                  message.sender === "user" ? "bg-primary text-primary-foreground self-end" : "bg-muted self-start"
                }`}
              >
                {message.content}
              </div>
            ))}
          </CardContent>

          <div className="p-4 border-t">
            <form onSubmit={handleSendMessage} className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button type="submit">Send</Button>
              <Button type="button" variant="outline" size="icon" onClick={toggleVoiceAgent} className="rounded-full">
                <Mic className="h-5 w-5" />
                <span className="sr-only">Voice Agent</span>
              </Button>
              <ThemeToggle />
            </form>
          </div>
        </Card>
      )}
    </div>
  )
}

