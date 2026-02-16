"use client"

import { useState, useEffect, useRef } from "react"
import { X, Mic, MicOff, Phone, MessageSquare, ArrowLeft, Menu } from "lucide-react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
// Remove this line:
// import { ParticleEffect } from './particle-effect'

// Define the possible states of the voice agent
type CallState = "idle" | "calling" | "ended"

interface VoiceAgentProps {
  agentName?: string
  agentTitle?: string
  agentImage?: string
  onClose?: () => void
  isDemo?: boolean
}

export function VoiceAgent({
  agentName = "Emily",
  agentTitle = "Job Application Assistant",
  agentImage = "/placeholder.svg?height=400&width=400",
  onClose,
  isDemo = true,
}: VoiceAgentProps) {
  const [callState, setCallState] = useState<CallState>("idle")
  const [isMuted, setIsMuted] = useState(false)
  const [callDuration, setCallDuration] = useState(0)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  // Handle call timer
  useEffect(() => {
    if (callState === "calling") {
      timerRef.current = setInterval(() => {
        setCallDuration((prev) => prev + 1)
      }, 1000)
    } else if (timerRef.current) {
      clearInterval(timerRef.current)
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [callState])

  // Format seconds to MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  // Handle starting a call
  const startCall = () => {
    setCallState("calling")
    setCallDuration(0)
  }

  // Handle ending a call
  const endCall = () => {
    setCallState("ended")
  }

  // Handle muting/unmuting
  const toggleMute = () => {
    setIsMuted(!isMuted)
  }

  // Handle returning to idle state
  const resetCall = () => {
    setCallState("idle")
    setCallDuration(0)
  }

  return (
    <div className="flex flex-col h-full w-full bg-white dark:bg-navy-950 rounded-xl overflow-hidden shadow-xl">
      <div className="flex flex-col md:flex-row h-full">
        {/* Left panel with controls */}
        <div className="flex-1 flex flex-col relative">
          {/* Header */}
          <div className="flex items-center p-6 pb-4 border-b">
            <Button variant="ghost" size="icon" className="rounded-full" onClick={onClose}>
              <ArrowLeft className="h-5 w-5" />
              <span className="sr-only">Back</span>
            </Button>
            <h1 className="text-xl font-medium ml-4">Voice</h1>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center p-6">
            {/* Agent avatar with particle effect */}
            <div className="relative mb-10">
              <div
                className={cn(
                  "h-36 w-36 rounded-full flex items-center justify-center",
                  callState === "calling"
                    ? "ring-4 ring-purple-500 ring-offset-4 ring-offset-white dark:ring-offset-navy-950"
                    : "",
                )}
              >
                <Avatar className="h-32 w-32 border-2 border-purple-100 dark:border-purple-900">
                  <AvatarImage src={agentImage} alt={agentName} />
                  <AvatarFallback className="bg-purple-400 text-white text-2xl">
                    {agentName.substring(0, 2)}
                  </AvatarFallback>
                </Avatar>
              </div>
            </div>

            {/* Agent name and title */}
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold flex items-center justify-center mb-1">
                {agentName}
                <span className="ml-2 bg-purple-900 text-white text-xs px-2 py-1 rounded-md">AI</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400">{agentTitle}</p>
            </div>

            {/* Call status and controls - changes based on call state */}
            {callState === "idle" && (
              <Button
                onClick={startCall}
                className="bg-purple-900 hover:bg-purple-800 text-white px-8 py-6 rounded-full"
              >
                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="4" y="10" width="2" height="4" rx="1" fill="currentColor" />
                    <rect x="8" y="8" width="2" height="8" rx="1" fill="currentColor" />
                    <rect x="12" y="4" width="2" height="16" rx="1" fill="currentColor" />
                    <rect x="16" y="6" width="2" height="12" rx="1" fill="currentColor" />
                    <rect x="20" y="8" width="2" height="8" rx="1" fill="currentColor" />
                  </svg>
                  Talk to {agentName}
                </div>
              </Button>
            )}

            {callState === "calling" && (
              <>
                <div className="flex items-center mb-12">
                  <span className="flex items-center mr-8">
                    <svg
                      className="w-5 h-5 mr-2 text-purple-900 dark:text-purple-400"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect x="4" y="10" width="2" height="4" rx="1" fill="currentColor" />
                      <rect x="8" y="8" width="2" height="8" rx="1" fill="currentColor" />
                      <rect x="12" y="4" width="2" height="16" rx="1" fill="currentColor" />
                      <rect x="16" y="6" width="2" height="12" rx="1" fill="currentColor" />
                      <rect x="20" y="8" width="2" height="8" rx="1" fill="currentColor" />
                    </svg>
                    Talking
                  </span>
                  <span className="text-gray-600 dark:text-gray-400">{formatTime(callDuration)}</span>
                </div>

                <div className="flex space-x-12">
                  <Button
                    onClick={toggleMute}
                    variant="outline"
                    size="icon"
                    className={cn(
                      "h-16 w-16 rounded-full border-2",
                      isMuted ? "border-red-500 bg-red-50 dark:bg-red-950" : "border-gray-200 dark:border-gray-700",
                    )}
                  >
                    {isMuted ? <MicOff className="h-6 w-6 text-red-500" /> : <Mic className="h-6 w-6" />}
                    <span className="sr-only">{isMuted ? "Unmute" : "Mute"}</span>
                  </Button>
                  <Button
                    onClick={endCall}
                    variant="destructive"
                    size="icon"
                    className="h-16 w-16 rounded-full bg-red-500 hover:bg-red-600"
                  >
                    <X className="h-6 w-6" />
                    <span className="sr-only">End Call</span>
                  </Button>
                </div>
                <div className="mt-4 flex justify-center">
                  <div className="grid grid-cols-2 gap-x-12">
                    <div className="flex flex-col items-center">
                      <p className={isMuted ? "text-red-500" : "text-gray-600 dark:text-gray-400"}>
                        {isMuted ? "Muted" : "Mute"}
                      </p>
                    </div>
                    <div className="flex flex-col items-center">
                      <p className="text-gray-600 dark:text-gray-400">End Call</p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {callState === "ended" && (
              <>
                <div className="flex items-center mb-12">
                  <span className="flex items-center mr-8 text-gray-600 dark:text-gray-400">
                    <X className="h-5 w-5 mr-2 text-gray-600 dark:text-gray-400" />
                    Call Ended
                  </span>
                  <span className="text-gray-600 dark:text-gray-400">{formatTime(callDuration)}</span>
                </div>

                <div className="flex space-x-4">
                  <Button
                    onClick={startCall}
                    variant="outline"
                    className="rounded-full px-6 py-2 border-2 border-gray-200 dark:border-gray-700"
                  >
                    <Phone className="h-5 w-5 mr-2 text-purple-900 dark:text-purple-400" />
                    Call Again
                  </Button>
                  <Button
                    onClick={onClose}
                    variant="outline"
                    className="rounded-full px-6 py-2 border-2 border-gray-200 dark:border-gray-700"
                  >
                    <MessageSquare className="h-5 w-5 mr-2 text-purple-900 dark:text-purple-400" />
                    Back to Chat
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right panel with agent image */}
        <div className="hidden md:block w-1/3 bg-purple-400 dark:bg-purple-700 relative">
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
            <div className="text-center text-white mb-4">
              <h2 className="text-2xl font-bold flex items-center justify-center mb-1">
                {agentName}
                <span className="ml-2 bg-white text-purple-900 text-xs px-2 py-1 rounded-md">AI</span>
              </h2>
              <p>{agentTitle}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 rounded-full text-white hover:bg-purple-500/20"
          >
            <Menu className="h-5 w-5" />
            <span className="sr-only">Menu</span>
          </Button>
          <img src="/placeholder.svg?height=800&width=400" alt="Agent" className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  )
}

