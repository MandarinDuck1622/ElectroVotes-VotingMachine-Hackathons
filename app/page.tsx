"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Home() {
  const [isLoading, setIsLoading] = useState(false)

  const handleGetStarted = () => {
    setIsLoading(true)
    window.location.href = "/login"
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-card to-background flex items-center justify-center p-4">
      {/* Background glow effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-md w-full">
        {/* Header with logo */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <Image src="/images/logo.png" alt="ElectoVote Logo" width={96} height={96} className="drop-shadow-lg" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">ElectoVote</h1>
          <p className="text-muted-foreground text-lg">Simple & Secure Voting</p>
        </div>

        {/* Card container */}
        <div className="bg-card border border-border rounded-2xl p-8 space-y-6 backdrop-blur-sm">
          <div className="space-y-2 text-center">
            <h2 className="text-xl font-semibold">Welcome</h2>
            <p className="text-muted-foreground">Join a voting room to cast your vote securely</p>
          </div>

          <Button
            onClick={handleGetStarted}
            disabled={isLoading}
            size="lg"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-12"
          >
            {isLoading ? "Loading..." : "Get Started"}
          </Button>

          <div className="pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground text-center">
              Your vote matters.{" "}
              <Link href="#" className="text-primary hover:text-accent transition-colors font-medium">
                Learn more
              </Link>
            </p>
          </div>
        </div>

        {/* Footer info */}
        <div className="mt-8 text-center text-xs text-muted-foreground">
          <p>Simple • Secure • Transparent</p>
        </div>
      </div>
    </main>
  )
}
