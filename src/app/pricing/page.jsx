import Link from 'next/link'

export default function PricingPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4">Pricing</h1>
      <p className="text-muted-foreground">Choose a plan that fits your goals.</p>
      <div className="mt-6"><Link href="/">← Back</Link></div>
    </div>
  )
}


