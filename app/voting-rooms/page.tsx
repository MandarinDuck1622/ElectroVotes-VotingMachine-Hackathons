"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { LogOut, Search } from "lucide-react"
import Image from "next/image"

interface Room {
  id: string
  code: string
  title: string
}

const MOCK_ROOMS: Room[] = [
  { id: "1", code: "K4s1", title: "Presidential Election 2024" },
  { id: "2", code: "S1s4", title: "State Governor Race" },
  { id: "3", code: "8Ol3", title: "Local Measures" },
]

export default function VotingRooms() {
  const [searchTerm, setSearchTerm] = useState("")
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const userId = localStorage.getItem("userId")
    if (!userId) {
      window.location.href = "/login"
    } else {
      setIsAuthenticated(true)
    }
  }, [])

  const filteredRooms = MOCK_ROOMS.filter(
    (room) =>
      room.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      room.title.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleJoin = (room: Room) => {
    localStorage.setItem("selectedRoom", room.code)
    localStorage.setItem("selectedRoomId", room.id)
    window.location.href = "/voting"
  }

  const handleExit = () => {
    localStorage.removeItem("userId")
    localStorage.removeItem("userEmail")
    localStorage.removeItem("authToken")
    localStorage.removeItem("selectedRoom")
    localStorage.removeItem("selectedRoomId")
    window.location.href = "/"
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-card to-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Image src="/images/logo.png" alt="ElectoVote Logo" width={40} height={40} />
            <h1 className="text-2xl font-bold">ElectoVote</h1>
          </div>
          <Button variant="outline" onClick={handleExit} className="gap-2 bg-transparent">
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </header>

      {/* Main content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Available Voting Rooms</h2>
          <p className="text-muted-foreground">Select a voting room to participate in an election</p>
        </div>

        {/* Search bar */}
        <div className="relative mb-8">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search room code or title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-card border-border h-12"
          />
        </div>

        {/* Rooms grid */}
        <div className="grid gap-4">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              className="bg-card border border-border rounded-xl p-6 flex justify-between items-center hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/20"
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-mono text-primary font-bold text-lg">#{room.code}</span>
                </div>
                <p className="text-muted-foreground text-sm">{room.title}</p>
              </div>
              <Button
                onClick={() => handleJoin(room)}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
              >
                Join
              </Button>
            </div>
          ))}
        </div>

        {filteredRooms.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No voting rooms found matching your search.</p>
          </div>
        )}
      </div>
    </main>
  )
}
