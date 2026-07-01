import Head from 'next/head'
import Link from 'next/link'
import Navbar from '../components/Navbar'

const features = [
  { icon: 'ti-clock',          title: 'Εβδομάδες, όχι χρόνια',    sub: '4–8 weeks vs 6–18 months for a classic sale' },
  { icon: 'ti-currency-euro',  title: 'Ελάχιστα μετρητά',          sub: 'Use your old apartment\'s value as capital' },
  { icon: 'ti-eye',            title: 'Πλήρης διαφάνεια',          sub: 'Known discount upfront. Zero surprises at signing.' },
  { icon: 'ti-tools',          title: 'Έτοιμο για κατοίκηση',      sub: 'All our apartments are fully renovated. Move right in.' },
]

const steps = [
  { n: '1', el: 'Αξιολόγησε', en: 'Estimate your apartment value in seconds' },
  { n: '2', el: 'Διάλεξε',    en: 'Browse our renovated Athens properties' },
  { n: '3', el: 'Κλείσε',     en: 'Quick meeting, simple contract. Done.' },
]

export default function Home() {
  return (
    <>
      <Head><title>Αλλάζω Σπίτι | TradeHome Athens</title></Head>
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-12">

        {/* HERO */}
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 bg-gray-100 text-gray-500 text-xs px-3 py-1.5 rounded-lg mb-5">
            <i className="ti ti-map-pin" aria-hidden="true" /> Athens, Greece
          </div>
          <h1 className="text-4xl font-semibold leading-tight text-gray-900 mb-4">
            Δώσε το παλιό σου σπίτι.<br />
            Πάρε ένα <span className="text-[#C4622D]">καινούργιο</span>.
          </h1>
          <p className="text-gray-500 text-base leading-relaxed mb-2">
            Αντάλλαξε το διαμέρισμά σου με ένα ανακαινισμένο σπίτι από το χαρτοφυλάκιό μας.
            Χωρίς τράπεζες, χωρίς μεσίτες, χωρίς ταλαιπωρία.
          </p>
          <p className="text-gray-400 text-sm italic mb-8">
            Trade your old apartment for a fully renovated home in Athens. No banks, no agents, no hassle.
          </p>
          <div className="flex gap-3 flex-wrap">
            <Link href="/apply" className="btn-primary">
              <i className="ti ti-send" aria-hidden="true" />
              Υποβολή αίτησης
            </Link>
            <Link href="/catalog" className="btn-secondary">
              <i className="ti ti-building" aria-hidden="true" />
              Δες τα διαθέσιμα
            </Link>
          </div>
        </div>

        {/* STEPS */}
        <div className="grid grid-cols-3 gap-4 mb-14">
          {steps.map(s => (
            <div key={s.n} className="card">
              <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-500 mb-3">
                {s.n}
              </div>
              <h3 className="text-sm font-medium text-gray-900 mb-1">{s.el}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{s.en}</p>
            </div>
          ))}
        </div>

        {/* WHY */}
        <h2 className="text-xl font-medium text-gray-900 mb-1">Γιατί TradeHome;</h2>
        <p className="text-sm text-gray-400 mb-6">Why TradeHome?</p>
        <div className="grid grid-cols-2 gap-4">
          {features.map(f => (
            <div key={f.title} className="card">
              <i className={`ti ${f.icon} text-xl text-[#C4622D] block mb-2`} aria-hidden="true" />
              <h3 className="text-sm font-medium text-gray-900 mb-1">{f.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{f.sub}</p>
            </div>
          ))}
        </div>

        {/* CTA BANNER */}
        <div className="mt-12 bg-[#1A3A5C] rounded-xl p-8 text-center">
          <h2 className="text-2xl font-medium text-white mb-2">Έτοιμος να αλλάξεις σπίτι;</h2>
          <p className="text-blue-200 text-sm mb-6">Ready to trade up? Submit your free application today.</p>
          <Link href="/apply" className="inline-flex items-center gap-2 bg-[#C4622D] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#A0501F] transition-colors">
            <i className="ti ti-send" aria-hidden="true" />
            Δωρεάν αίτηση / Free application
          </Link>
        </div>

      </main>
    </>
  )
}
