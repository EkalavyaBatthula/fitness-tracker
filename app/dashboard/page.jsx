"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dumbbell,
  Target,
  TrendingUp,
  Apple,
  Activity,
  Clock,
  File as Fire,
  Trophy,
  Plus,
  Settings as SettingsIcon,
  User as UserIcon,
  LogOut,
} from "lucide-react"

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [isAuthed, setIsAuthed] = useState(false)

  useEffect(() => {
    try {
      const auth = JSON.parse(localStorage.getItem("auth") || "null")
      if (auth?.isLoggedIn) setIsAuthed(true)
      else window.location.href = "/login"
    } catch {
      window.location.href = "/login"
    }
  }, [])

  const handleLogout = () => {
    try {
      localStorage.removeItem("auth")
    } catch {}
    window.location.href = "/login"
  }

  if (!isAuthed) return null

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2">
                <Dumbbell className="h-8 w-8 text-primary" />
                <span className="text-2xl font-bold text-foreground">FitTracker</span>
              </Link>
              <Badge variant="secondary">Pro Member</Badge>
            </div>

            <div className="flex items-center space-x-2 sm:space-x-4">
              <Button variant="outline" size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Log Workout
              </Button>
              <Link href="/settings">
                <Button variant="ghost" size="sm">
                  <SettingsIcon className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/profile">
                <Button variant="ghost" size="sm">
                  <UserIcon className="h-4 w-4" />
                </Button>
              </Link>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, John!</h1>
          <p className="text-muted-foreground">Here's your fitness progress overview</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="workouts">Workouts</TabsTrigger>
            <TabsTrigger value="nutrition">Nutrition</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Today's Calories</CardTitle>
                  <Fire className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">1,847</div>
                  <p className="text-xs text-muted-foreground">+12% from yesterday</p>
                  <Progress value={75} className="mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Workouts This Week</CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4</div>
                  <p className="text-xs text-muted-foreground">3 more to reach goal</p>
                  <Progress value={57} className="mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
                  <Trophy className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12 days</div>
                  <p className="text-xs text-muted-foreground">Personal best!</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Weight Progress</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">-5.2 lbs</div>
                  <p className="text-xs text-muted-foreground">This month</p>
                </CardContent>
              </Card>
            </div>

            {/* Today's Plan */}
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="h-5 w-5 mr-2 text-primary" />
                    Today's Workout
                  </CardTitle>
                  <CardDescription>Upper Body Strength Training</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Bench Press</span>
                      <Badge variant="outline">3 sets</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Pull-ups</span>
                      <Badge variant="outline">3 sets</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Shoulder Press</span>
                      <Badge variant="outline">3 sets</Badge>
                    </div>
                    <Button className="w-full mt-4">
                      <Clock className="h-4 w-4 mr-2" />
                      Start Workout (45 min)
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Apple className="h-5 w-5 mr-2 text-primary" />
                    Nutrition Goals
                  </CardTitle>
                  <CardDescription>Daily macronutrient targets</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Protein</span>
                        <span>120g / 150g</span>
                      </div>
                      <Progress value={80} />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Carbs</span>
                        <span>180g / 200g</span>
                      </div>
                      <Progress value={90} />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Fat</span>
                        <span>45g / 65g</span>
                      </div>
                      <Progress value={69} />
                    </div>
                    <Button variant="outline" className="w-full mt-4 bg-transparent">
                      Log Meal
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="workouts" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Workout History</h2>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Workout
              </Button>
            </div>

            <div className="grid gap-4">
              {[
                { name: "Upper Body Strength", date: "Today", duration: "45 min", calories: 320 },
                { name: "HIIT Cardio", date: "Yesterday", duration: "30 min", calories: 280 },
                { name: "Lower Body Strength", date: "2 days ago", duration: "50 min", calories: 350 },
                { name: "Yoga Flow", date: "3 days ago", duration: "60 min", calories: 180 },
              ].map((workout, index) => (
                <Card key={index}>
                  <CardContent className="flex items-center justify-between p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <Dumbbell className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{workout.name}</h3>
                        <p className="text-sm text-muted-foreground">{workout.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{workout.duration}</p>
                      <p className="text-sm text-muted-foreground">{workout.calories} cal</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="nutrition" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Nutrition Tracking</h2>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Log Food
              </Button>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Today's Meals</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { meal: "Breakfast", food: "Oatmeal with berries", calories: 320 },
                    { meal: "Lunch", food: "Grilled chicken salad", calories: 450 },
                    { meal: "Snack", food: "Greek yogurt", calories: 150 },
                    { meal: "Dinner", food: "Salmon with vegetables", calories: 520 },
                  ].map((entry, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <div>
                        <p className="font-medium">{entry.meal}</p>
                        <p className="text-sm text-muted-foreground">{entry.food}</p>
                      </div>
                      <Badge variant="outline">{entry.calories} cal</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Weekly Nutrition Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary">1,847</div>
                      <p className="text-sm text-muted-foreground">Average daily calories</p>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-xl font-semibold">125g</div>
                        <p className="text-xs text-muted-foreground">Avg Protein</p>
                      </div>
                      <div>
                        <div className="text-xl font-semibold">185g</div>
                        <p className="text-xs text-muted-foreground">Avg Carbs</p>
                      </div>
                      <div>
                        <div className="text-xl font-semibold">52g</div>
                        <p className="text-xs text-muted-foreground">Avg Fat</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="progress" className="space-y-6">
            <h2 className="text-2xl font-bold">Progress Tracking</h2>

            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Weight Progress</CardTitle>
                  <CardDescription>Last 30 days</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-4">
                    <div className="text-3xl font-bold text-primary">-5.2 lbs</div>
                    <p className="text-sm text-muted-foreground">Total weight loss</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Starting weight</span>
                      <span>175.2 lbs</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Current weight</span>
                      <span>170.0 lbs</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Goal weight</span>
                      <span>165.0 lbs</span>
                    </div>
                  </div>
                  <Progress value={52} className="mt-4" />
                  <p className="text-xs text-muted-foreground mt-2">52% to goal</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Fitness Achievements</CardTitle>
                  <CardDescription>Your recent milestones</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { achievement: "12-day workout streak", date: "Today", icon: "🔥" },
                    { achievement: "Bench press PR: 185 lbs", date: "3 days ago", icon: "💪" },
                    { achievement: "Completed first 5K", date: "1 week ago", icon: "🏃" },
                    { achievement: "Lost 5 pounds", date: "2 weeks ago", icon: "⚖️" },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="text-2xl">{item.icon}</div>
                      <div className="flex-1">
                        <p className="font-medium">{item.achievement}</p>
                        <p className="text-sm text-muted-foreground">{item.date}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}


