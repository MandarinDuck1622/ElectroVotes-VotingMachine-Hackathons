"use client"

import { useSearchParams } from "next/navigation"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function VoteConfirmation() {
  const searchParams = useSearchParams()
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const candidate = searchParams.get("candidate") || ""
  const candidateId = searchParams.get("candidateId") || ""
  const timestamp = searchParams.get("timestamp") || ""

  if (!isMounted) {
    return null
  }

  return (
    <main className="min-h-screen bg-linear-to-b from-background via-card to-background flex items-center justify-center p-4">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-md w-full">
        {/* Success checkmark */}
        <div className="text-center mb-8">
          <div className="inline-block mb-6">
            <div className="w-20 h-20 bg-linear-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center animate-pulse">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-2">Vote Recorded!</h1>
          <p className="text-muted-foreground">Your vote has been successfully submitted.</p>
        </div>

        {/* Vote details */}
        <Card className="bg-card border-border p-6 space-y-4 mb-6">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Candidate</p>
            <p className="text-lg font-semibold">{candidate}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-1">Vote ID</p>
            <p className="text-sm font-mono text-primary">{candidateId}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-1">Timestamp</p>
            <p className="text-sm font-mono">{new Date(timestamp).toLocaleString()}</p>
          </div>
        </Card>

        {/* Action buttons */}
        <div className="flex flex-col gap-3">
          <Button
            onClick={() => {
              window.location.href = "/voting-rooms"
            }}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-11 gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Rooms
          </Button>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Thank you for participating in this election. Your vote is secure and recorded.
        </p>
      </div>
    </main>
  )
}
