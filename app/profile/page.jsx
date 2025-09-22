"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function ProfilePage() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const auth = JSON.parse(localStorage.getItem("auth") || "null")
      if (!auth?.isLoggedIn) {
        window.location.href = "/login"
        return
      }
      setEmail(auth?.email || "user@example.com")
      setLoading(false)
    } catch {
      window.location.href = "/login"
    }
  }, [])

  if (loading) return null

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Your Profile</h1>
          <Link href="/dashboard">
            <Button variant="outline">Back to Dashboard</Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription>Basic account information</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4">
              <Avatar>
                <AvatarImage src="/placeholder-user.jpg" alt="User" />
                <AvatarFallback>FT</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-semibold">{email}</div>
                <div className="text-sm text-muted-foreground">Member since 2024</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


