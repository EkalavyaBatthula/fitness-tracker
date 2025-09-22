import Link from 'next/link'

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4">About FitTracker</h1>
      <p className="text-muted-foreground">We help you achieve your fitness goals with personalized plans.</p>
      <div className="mt-6"><Link href="/">← Back</Link></div>
    </div>
  )
}


