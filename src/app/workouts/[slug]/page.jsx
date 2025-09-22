import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const WORKOUTS = {
  beginner: {
    title: 'Beginner Program',
    description: 'Perfect for newcomers to build consistency and fundamentals.',
    bullets: ['3 days/week', '30-45 minutes', 'Full body workouts', 'Basic equipment'],
  },
  strength: {
    title: 'Strength Program',
    description: 'Progressive overload focus for strength and muscle gains.',
    bullets: ['4-5 days/week', '45-60 minutes', 'Compound movements'],
  },
  hiit: {
    title: 'HIIT Program',
    description: 'High-intensity intervals for fat burning and conditioning.',
    bullets: ['3-4 days/week', '20-30 minutes', 'Cardio intervals'],
  },
  yoga: {
    title: 'Yoga Program',
    description: 'Flexibility, mobility, and mindfulness practice.',
    bullets: ['Daily practice', '15-60 minutes', 'No equipment needed'],
  },
}

export default function WorkoutDetail({ params }) {
  const w = WORKOUTS[params.slug] || null
  if (!w) return <div className="container mx-auto px-4 py-12">Program not found</div>
  return (
    <div className="container mx-auto px-4 py-12">
      <Link href="/" className="text-sm text-primary">← Back</Link>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>{w.title}</CardTitle>
          <CardDescription>{w.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-5 space-y-2">
            {w.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
          <div className="mt-6 flex gap-3">
            <Link href="/dashboard"><Button>Start Today</Button></Link>
            <Link href="/signup"><Button variant="outline">Upgrade</Button></Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}


