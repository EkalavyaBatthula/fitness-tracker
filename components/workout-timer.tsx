"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Play, Pause, RotateCcw, SkipForward } from "lucide-react"
import { useState, useEffect } from "react"

interface WorkoutTimerProps {
  workoutName: string
  exercises: Array<{
    name: string
    duration: number
    rest: number
  }>
}

export function WorkoutTimer({ workoutName, exercises }: WorkoutTimerProps) {
  const [currentExercise, setCurrentExercise] = useState(0)
  const [timeLeft, setTimeLeft] = useState(exercises[0]?.duration || 0)
  const [isActive, setIsActive] = useState(false)
  const [isResting, setIsResting] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft - 1)
      }, 1000)
    } else if (timeLeft === 0 && !isCompleted) {
      if (!isResting) {
        // Exercise completed, start rest
        setIsResting(true)
        setTimeLeft(exercises[currentExercise].rest)
      } else {
        // Rest completed, move to next exercise
        setIsResting(false)
        if (currentExercise < exercises.length - 1) {
          setCurrentExercise(currentExercise + 1)
          setTimeLeft(exercises[currentExercise + 1].duration)
        } else {
          // Workout completed
          setIsCompleted(true)
          setIsActive(false)
        }
      }
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isActive, timeLeft, currentExercise, exercises, isResting, isCompleted])

  const toggleTimer = () => {
    setIsActive(!isActive)
  }

  const resetTimer = () => {
    setIsActive(false)
    setCurrentExercise(0)
    setTimeLeft(exercises[0]?.duration || 0)
    setIsResting(false)
    setIsCompleted(false)
  }

  const skipExercise = () => {
    if (currentExercise < exercises.length - 1) {
      setCurrentExercise(currentExercise + 1)
      setTimeLeft(exercises[currentExercise + 1].duration)
      setIsResting(false)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const totalProgress = ((currentExercise + (isResting ? 1 : 0)) / (exercises.length * 2)) * 100

  if (isCompleted) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-center">🎉 Workout Complete!</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <p className="text-lg">Great job completing {workoutName}!</p>
          <Button onClick={resetTimer} className="w-full">
            Start New Workout
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-center">{workoutName}</CardTitle>
        <Progress value={totalProgress} className="w-full" />
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">{isResting ? "Rest Time" : exercises[currentExercise]?.name}</h2>
          <div className="text-6xl font-mono font-bold text-primary">{formatTime(timeLeft)}</div>
          <p className="text-muted-foreground mt-2">
            Exercise {currentExercise + 1} of {exercises.length}
          </p>
        </div>

        <div className="flex justify-center space-x-4">
          <Button onClick={toggleTimer} size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            {isActive ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          </Button>

          <Button onClick={resetTimer} size="lg" variant="outline">
            <RotateCcw className="h-5 w-5" />
          </Button>

          <Button onClick={skipExercise} size="lg" variant="outline">
            <SkipForward className="h-5 w-5" />
          </Button>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold">Upcoming Exercises:</h3>
          {exercises.slice(currentExercise + 1, currentExercise + 4).map((exercise, index) => (
            <div key={index} className="flex justify-between text-sm text-muted-foreground">
              <span>{exercise.name}</span>
              <span>{formatTime(exercise.duration)}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
