import Link from 'next/link'

export default function DietPlansIndex() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4">Diet Plans</h1>
      <ul className="list-disc pl-5 space-y-2">
        <li><Link href="/diet-plans/weight-loss" className="text-primary">Weight Loss Plan</Link></li>
        <li><Link href="/diet-plans/muscle-building" className="text-primary">Muscle Building Plan</Link></li>
        <li><Link href="/diet-plans/maintenance" className="text-primary">Maintenance Plan</Link></li>
      </ul>
      <div className="mt-6"><Link href="/">← Back</Link></div>
    </div>
  )
}


