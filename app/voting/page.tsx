"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowLeft, CheckCircle } from "lucide-react"

interface Candidate {
  id: string
  name: string
  image: string
  description: string
}

const CANDIDATES: Candidate[] = [
  {
    id: "1",
    name: "TRUMP",
    image: "/images/image-removebg-preview.png",
    description: "Republican Candidate",
  },
  {
    id: "2",
    name: "KAMALA",
    image: "/images/image-removebg-preview-20-281-29.png",
    description: "Democratic Candidate",
  },
]

export default function Voting() {
  const [isVoting, setIsVoting] = useState(false)
  const [votedCandidate, setVotedCandidate] = useState<string | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const userId = localStorage.getItem("userId")
    if (!userId) {
      window.location.href = "/login"
    } else {
      setIsAuthenticated(true)
    }
  }, [])

  const handleVote = async (candidate: Candidate) => {
    setIsVoting(true)
    setVotedCandidate(candidate.id)

    try {
      const userId = localStorage.getItem("userId")
      const roomId = localStorage.getItem("selectedRoomId")
      const timestamp = new Date().toISOString()

      // TODO: Replace with actual SQL backend call
      // This will POST vote data to your backend
      const response = await fetch("/api/votes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          roomId,
          candidateId: candidate.id,
          candidateName: candidate.name,
          timestamp,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to record vote")
      }

      // Simulate brief delay for UX
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const queryParams = new URLSearchParams({
        candidate: candidate.name,
        candidateId: candidate.id,
        timestamp: timestamp,
      })

      window.location.href = `/vote-confirmation?${queryParams.toString()}`
    } catch (error) {
      console.error("Error voting:", error)
      alert("An error occurred while submitting your vote.")
      setIsVoting(false)
      setVotedCandidate(null)
    }
  }

  const handleGoBack = () => {
    window.location.href = "/voting-rooms"
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-card to-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={handleGoBack} className="text-primary hover:bg-primary/10">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-2xl font-bold">Vote for President</h1>
        </div>
      </header>

      {/* Main content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold mb-2">2024 Presidential Election</h2>
          <p className="text-lg text-muted-foreground">Select your candidate and confirm your vote</p>
        </div>

        {/* Candidates grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {CANDIDATES.map((candidate) => (
            <div key={candidate.id} className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all opacity-0 group-hover:opacity-100"></div>
              <div className="relative bg-card border border-border rounded-2xl p-8 text-center hover:border-primary/50 transition-all">
                {/* Image container */}
                <div className="relative w-48 h-48 mx-auto mb-6 rounded-xl overflow-hidden bg-muted/50">
                  <Image
                    src={candidate.image || "/placeholder.svg"}
                    alt={candidate.name}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>

                {/* Candidate info */}
                <h3 className="text-2xl font-bold mb-1">{candidate.name}</h3>
                <p className="text-muted-foreground mb-6">{candidate.description}</p>

                {/* Vote button */}
                <Button
                  onClick={() => handleVote(candidate)}
                  disabled={isVoting}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-12 mb-2 gap-2"
                >
                  {votedCandidate === candidate.id && isVoting ? (
                    <>
                      <span className="animate-spin">⏳</span>
                      Voting...
                    </>
                  ) : votedCandidate === candidate.id ? (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Voted
                    </>
                  ) : (
                    "Vote for " + candidate.name
                  )}
                </Button>

                <p className="text-xs text-muted-foreground">Your vote will be securely recorded</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
