import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const PLANS = {
  'weight-loss': {
    title: 'Weight Loss Plan',
    description: 'Balanced meals designed to help you lose weight sustainably.',
    bullets: ['1,200-1,500 calories/day', 'High protein, low carb', 'Weekly meal prep guides'],
    image: '/healthy-weight-loss-meals-with-vegetables-and-lean.jpg',
  },
  'muscle-building': {
    title: 'Muscle Building Plan',
    description: 'High-protein meals to support muscle growth and recovery.',
    bullets: ['2,200-2,800 calories/day', '1.6g protein/kg body weight', 'Pre & post workout nutrition'],
    image: '/muscle-building-meals-with-protein-rich-foods-and-.jpg',
  },
  maintenance: {
    title: 'Maintenance Plan',
    description: 'Balanced nutrition to maintain your current weight.',
    bullets: ['1,800-2,200 calories/day', 'Balanced macronutrients', 'Flexible meal options'],
    image: '/balanced-healthy-meals-with-fruits-vegetables-whol.jpg',
  },
}

export default function DietPlanDetail({ params }) {
  const plan = PLANS[params.slug] || null
  if (!plan) return <div className="container mx-auto px-4 py-12">Plan not found</div>
  return (
    <div className="container mx-auto px-4 py-12">
      <Link href="/" className="text-sm text-primary">← Back</Link>
      <div className="grid md:grid-cols-2 gap-8 mt-6">
        <img src={plan.image} alt={plan.title} className="w-full rounded-xl border" />
        <Card>
          <CardHeader>
            <CardTitle>{plan.title}</CardTitle>
            <CardDescription>{plan.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-5 space-y-2">
              {plan.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
            <div className="mt-6 flex gap-3">
              <Button>Choose Plan</Button>
              <Link href="/signup"><Button variant="outline">Start Trial</Button></Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


