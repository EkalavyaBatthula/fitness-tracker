"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Dumbbell, Apple, Target, Users, Star, ArrowRight, Menu, X } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export default function FitnessTracker() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Dumbbell className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-foreground">FitTracker</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection("home")}
                className="text-foreground hover:text-primary transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("diet")}
                className="text-foreground hover:text-primary transition-colors"
              >
                Diet Plans
              </button>
              <button
                onClick={() => scrollToSection("workouts")}
                className="text-foreground hover:text-primary transition-colors"
              >
                Workouts
              </button>
              <button
                onClick={() => scrollToSection("pricing")}
                className="text-foreground hover:text-primary transition-colors"
              >
                Pricing
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-foreground hover:text-primary transition-colors"
              >
                About
              </button>
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center space-x-4">
              <Link href="/login">
                <Button variant="outline">Sign In</Button>
              </Link>
              <Link href="/signup">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Get Started</Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-border">
              <div className="flex flex-col space-y-4 pt-4">
                <button
                  onClick={() => scrollToSection("home")}
                  className="text-left text-foreground hover:text-primary transition-colors"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("diet")}
                  className="text-left text-foreground hover:text-primary transition-colors"
                >
                  Diet Plans
                </button>
                <button
                  onClick={() => scrollToSection("workouts")}
                  className="text-left text-foreground hover:text-primary transition-colors"
                >
                  Workouts
                </button>
                <button
                  onClick={() => scrollToSection("pricing")}
                  className="text-left text-foreground hover:text-primary transition-colors"
                >
                  Pricing
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-left text-foreground hover:text-primary transition-colors"
                >
                  About
                </button>
                <div className="flex flex-col space-y-2 pt-4">
                  <Link href="/login">
                    <Button variant="outline" className="w-full bg-transparent">
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/signup">
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                      Get Started
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/5"></div>
        <img
          src="/diverse-people-exercising-in-modern-gym-with-natur.jpg"
          alt="People exercising"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative container mx-auto px-4 text-center">
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">Transform Your Life Today</Badge>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 text-balance">
            Transform Your
            <span className="text-primary block">Fitness Journey</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
            Personalized diet and workout plans tailored just for you. Track your progress, achieve your goals, and
            become the best version of yourself.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/demo">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent">
                Watch Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Diet Plans Section */}
      <section id="diet" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">Nutrition Plans</Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Personalized Diet Plans
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Choose from our expertly crafted meal plans designed to fuel your fitness goals and lifestyle.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <img
                  src="/healthy-weight-loss-meals-with-vegetables-and-lean.jpg"
                  alt="Weight Loss Plan"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-card-foreground">Weight Loss Plan</CardTitle>
                <CardDescription>
                  Balanced meals designed to help you lose weight sustainably while maintaining energy levels.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    1,200-1,500 calories per day
                  </li>
                  <li className="flex items-center text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    High protein, low carb focus
                  </li>
                  <li className="flex items-center text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Weekly meal prep guides
                  </li>
                </ul>
                <Link href="/diet-plans/weight-loss">
                  <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                    View Plan Details
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <img
                  src="/muscle-building-meals-with-protein-rich-foods-and-.jpg"
                  alt="Muscle Building Plan"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-card-foreground">Muscle Building Plan</CardTitle>
                <CardDescription>
                  High-protein meals to support muscle growth and recovery from intense workouts.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    2,200-2,800 calories per day
                  </li>
                  <li className="flex items-center text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    1.6g protein per kg body weight
                  </li>
                  <li className="flex items-center text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Pre & post workout nutrition
                  </li>
                </ul>
                <Link href="/diet-plans/muscle-building">
                  <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                    View Plan Details
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <img
                  src="/balanced-healthy-meals-with-fruits-vegetables-whol.jpg"
                  alt="Maintenance Plan"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle className="text-card-foreground">Maintenance Plan</CardTitle>
                <CardDescription>
                  Balanced nutrition to maintain your current weight while supporting an active lifestyle.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    1,800-2,200 calories per day
                  </li>
                  <li className="flex items-center text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Balanced macronutrients
                  </li>
                  <li className="flex items-center text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    Flexible meal options
                  </li>
                </ul>
                <Link href="/diet-plans/maintenance">
                  <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                    View Plan Details
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Workout Plans Section */}
      <section id="workouts" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Training Programs</Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Effective Workout Plans
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              From beginner-friendly routines to advanced training programs, find the perfect workout for your fitness
              level.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card
              className="bg-card border-border hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => (window.location.href = "/workouts/beginner")}
            >
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-card-foreground">Beginner</CardTitle>
                <CardDescription>Perfect for fitness newcomers</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• 3 days per week</li>
                  <li>• 30-45 minutes</li>
                  <li>• Full body workouts</li>
                  <li>• Basic equipment</li>
                </ul>
              </CardContent>
            </Card>

            <Card
              className="bg-card border-border hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => (window.location.href = "/workouts/strength")}
            >
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Dumbbell className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-card-foreground">Strength</CardTitle>
                <CardDescription>Build muscle and power</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• 4-5 days per week</li>
                  <li>• 45-60 minutes</li>
                  <li>• Progressive overload</li>
                  <li>• Compound movements</li>
                </ul>
              </CardContent>
            </Card>

            <Card
              className="bg-card border-border hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => (window.location.href = "/workouts/hiit")}
            >
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Apple className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-card-foreground">HIIT</CardTitle>
                <CardDescription>High-intensity fat burning</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• 3-4 days per week</li>
                  <li>• 20-30 minutes</li>
                  <li>• Cardio intervals</li>
                  <li>• Bodyweight focus</li>
                </ul>
              </CardContent>
            </Card>

            <Card
              className="bg-card border-border hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => (window.location.href = "/workouts/yoga")}
            >
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-card-foreground">Yoga</CardTitle>
                <CardDescription>Flexibility and mindfulness</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Daily practice</li>
                  <li>• 15-60 minutes</li>
                  <li>• Mind-body connection</li>
                  <li>• No equipment needed</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Choose Your Plan</Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Start your fitness journey today with our flexible pricing options designed to fit your lifestyle.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="bg-card border-border">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl text-card-foreground">Basic</CardTitle>
                <div className="text-4xl font-bold text-primary mt-4">
                  $9<span className="text-lg text-muted-foreground">/month</span>
                </div>
                <CardDescription>Perfect for getting started</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-primary mr-3" />
                    Basic workout plans
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-primary mr-3" />
                    Nutrition guidelines
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-primary mr-3" />
                    Progress tracking
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-primary mr-3" />
                    Mobile app access
                  </li>
                </ul>
                <Link href="/signup?plan=basic">
                  <Button className="w-full bg-transparent" variant="outline">
                    Get Started
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-card border-primary shadow-lg relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
              </div>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl text-card-foreground">Pro</CardTitle>
                <div className="text-4xl font-bold text-primary mt-4">
                  $19<span className="text-lg text-muted-foreground">/month</span>
                </div>
                <CardDescription>For serious fitness enthusiasts</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-primary mr-3" />
                    All Basic features
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-primary mr-3" />
                    Personalized meal plans
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-primary mr-3" />
                    Advanced analytics
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-primary mr-3" />
                    Wearable device sync
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-primary mr-3" />
                    Priority support
                  </li>
                </ul>
                <Link href="/signup?plan=pro">
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Start Free Trial
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl text-card-foreground">Elite</CardTitle>
                <div className="text-4xl font-bold text-primary mt-4">
                  $39<span className="text-lg text-muted-foreground">/month</span>
                </div>
                <CardDescription>Maximum results and support</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-primary mr-3" />
                    All Pro features
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-primary mr-3" />
                    1-on-1 coaching calls
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-primary mr-3" />
                    Custom workout creation
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-primary mr-3" />
                    Supplement recommendations
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-primary mr-3" />
                    24/7 chat support
                  </li>
                </ul>
                <Link href="/contact?plan=elite">
                  <Button className="w-full bg-transparent" variant="outline">
                    Contact Sales
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">About FitTracker</Badge>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
                Your Partner in Fitness Success
              </h2>
              <p className="text-lg text-muted-foreground mb-6 text-pretty">
                FitTracker was founded with a simple mission: to make fitness accessible, personalized, and sustainable
                for everyone. Our team of certified trainers, nutritionists, and technology experts work together to
                create the most effective fitness solutions.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">50K+</div>
                  <div className="text-sm text-muted-foreground">Active Users</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">95%</div>
                  <div className="text-sm text-muted-foreground">Success Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">1M+</div>
                  <div className="text-sm text-muted-foreground">Workouts Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">4.9</div>
                  <div className="text-sm text-muted-foreground">App Store Rating</div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex -space-x-2">
                  <img
                    src="/professional-fitness-trainer-headshot.jpg"
                    alt="Trainer"
                    className="w-10 h-10 rounded-full border-2 border-background"
                  />
                  <img
                    src="/nutritionist-professional-headshot.jpg"
                    alt="Nutritionist"
                    className="w-10 h-10 rounded-full border-2 border-background"
                  />
                  <img
                    src="/fitness-coach-professional-headshot.jpg"
                    alt="Coach"
                    className="w-10 h-10 rounded-full border-2 border-background"
                  />
                </div>
                <div>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">Trusted by fitness professionals</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/modern-fitness-app-interface-on-smartphone-and-tab.jpg"
                alt="FitTracker App Interface"
                className="w-full rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-4 rounded-xl shadow-lg">
                <div className="text-2xl font-bold">Join Today!</div>
                <div className="text-sm opacity-90">Start your transformation</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-sidebar text-sidebar-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Dumbbell className="h-8 w-8 text-sidebar-primary" />
                <span className="text-2xl font-bold">FitTracker</span>
              </div>
              <p className="text-sidebar-foreground/80 mb-4">
                Transform your fitness journey with personalized plans and expert guidance.
              </p>
              <div className="flex space-x-4">
                <Button size="sm" variant="outline" className="border-sidebar-border bg-transparent">
                  Download iOS
                </Button>
                <Button size="sm" variant="outline" className="border-sidebar-border bg-transparent">
                  Download Android
                </Button>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Features</h4>
              <ul className="space-y-2 text-sm text-sidebar-foreground/80">
                <li>
                  <Link href="/workouts" className="hover:text-sidebar-primary transition-colors">
                    Workout Plans
                  </Link>
                </li>
                <li>
                  <Link href="/diet-plans" className="hover:text-sidebar-primary transition-colors">
                    Diet Plans
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard" className="hover:text-sidebar-primary transition-colors">
                    Progress Tracking
                  </Link>
                </li>
                <li>
                  <Link href="/integrations" className="hover:text-sidebar-primary transition-colors">
                    Wearable Sync
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-sidebar-foreground/80">
                <li>
                  <Link href="/help" className="hover:text-sidebar-primary transition-colors">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-sidebar-primary transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-sidebar-primary transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-sidebar-primary transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-sidebar-foreground/80">
                <li>
                  <Link href="/about" className="hover:text-sidebar-primary transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-sidebar-primary transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-sidebar-primary transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/press" className="hover:text-sidebar-primary transition-colors">
                    Press
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-sidebar-border mt-12 pt-8 text-center text-sm text-sidebar-foreground/60">
            <p>&copy; 2024 FitTracker. All rights reserved. Built with passion for your fitness success.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}



