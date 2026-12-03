import { OpportunityScorer } from '../components/OpportunityScorer'
import { PriceCalculator } from '../components/PriceCalculator'
import { ProcessMapper } from '../components/ProcessMapper'
import { ROICalculator } from '../components/ROICalculator'

const SECTIONS = [
  { id: 'process', label: 'Process map' },
  { id: 'scorer', label: 'Opportunity scorer' },
  { id: 'roi', label: 'ROI' },
  { id: 'price', label: 'Pricing' },
]

export default function Tools() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-extrabold text-navy-950 dark:text-white">Interactive tools</h1>
      <p className="mt-2 text-navy-700 dark:text-navy-200">
        Use these in client meetings, in the order of a real engagement: map the process (lesson 5.2), score the opportunities (5.4), build the business case (10.2) and price the work (11.2). Everything updates as you type.
      </p>
      <nav className="mt-4 flex flex-wrap gap-2" aria-label="Tools on this page">
        {SECTIONS.map((s) => (
          <button key={s.id} className="chip text-sm" onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' })}>
            {s.label}
          </button>
        ))}
      </nav>
      <div id="process"><ProcessMapper /></div>
      <div id="scorer"><OpportunityScorer /></div>
      <div id="roi"><ROICalculator /></div>
      <div id="price"><PriceCalculator /></div>
    </div>
  )
}
