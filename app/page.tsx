"use client"

import { useTheme } from "next-themes"
import { Chatbot } from "@/components/chatbot"
import { useEffect, useState } from "react"

export default function Home() {
  const { theme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Avoid hydration mismatch by only rendering theme-dependent elements after component is mounted
  useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = mounted && (theme === "dark" || resolvedTheme === "dark")

  return (
    <main className={mounted ? (isDark ? "bg-gradient-dark" : "bg-gradient-light") : ""}>
      <div className="container mx-auto p-4 md:p-8 flex min-h-screen items-center justify-center">
        <div className="w-full max-w-md">
          <h1 className={`text-3xl font-bold mb-6 text-center ${isDark ? "text-white" : "text-navy-950"}`}>
            AI Assistant Chatbot
          </h1>
          <Chatbot />
        </div>
      </div>
    </main>
  )
}

