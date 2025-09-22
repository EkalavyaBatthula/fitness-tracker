import Link from 'next/link'

export default function WorkoutsIndex() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4">Workouts</h1>
      <ul className="list-disc pl-5 space-y-2">
        <li><Link href="/workouts/beginner" className="text-primary">Beginner</Link></li>
        <li><Link href="/workouts/strength" className="text-primary">Strength</Link></li>
        <li><Link href="/workouts/hiit" className="text-primary">HIIT</Link></li>
        <li><Link href="/workouts/yoga" className="text-primary">Yoga</Link></li>
      </ul>
      <div className="mt-6"><Link href="/">← Back</Link></div>
    </div>
  )
}


