import Head from 'next/head'
import Link from 'next/link'
import Navbar from '../components/Navbar'

const STEPS = [
  { key:'submitted', icon:'ti-check',       label:'Υποβολή',    en:'Submitted' },
  { key:'review',    icon:'ti-search',       label:'Αξιολόγηση', en:'Review' },
  { key:'visit',     icon:'ti-calendar',     label:'Ραντεβού',   en:'Visit' },
  { key:'offer',     icon:'ti-file-text',    label:'Προσφορά',   en:'Offer' },
  { key:'deal',      icon:'ti-writing',      label:'Συμφωνία',   en:'Deal' },
  { key:'keys',      icon:'ti-key',          label:'Παράδοση',   en:'Keys' },
]

const CURRENT_STEP = 1  // 0-indexed: 0=submitted, 1=review, etc.

export default function Status() {
  return (
    <>
      <Head><title>Κατάσταση αίτησης – TradeHome</title></Head>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-medium text-gray-900 mb-1">Κατάσταση αίτησης</h1>
        <p className="text-sm text-gray-400 mb-8">Application status — your trade-in journey</p>

        {/* REF CARD */}
        <div className="bg-[#1A3A5C] text-white rounded-xl px-5 py-4 mb-6 flex items-center justify-between">
          <div>
            <div className="text-xs text-blue-200 mb-1">Application reference</div>
            <div className="text-base font-medium">#AHS-2025-047</div>
            <div className="text-xs text-blue-200 mt-1">Ζωγράφου, 75 τ.μ. → Δάφνη Ιδράς 11</div>
          </div>
          <span className="bg-amber-100 text-amber-700 text-xs font-medium px-3 py-1 rounded-lg">
            Under review
          </span>
        </div>

        {/* FLOW */}
        <div className="card mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-5">Progress</h3>
          <div className="flex items-start justify-between">
            {STEPS.map((s, i) => {
              const done   = i < CURRENT_STEP
              const active = i === CURRENT_STEP
              const future = i > CURRENT_STEP
              return (
                <div key={s.key} className="flex flex-col items-center flex-1">
                  <div className="relative w-full flex items-center justify-center">
                    {i > 0 && (
                      <div className={`absolute right-1/2 top-4 w-full h-px ${done?'bg-green-400':'bg-gray-200'}`} />
                    )}
                    <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center border-2 text-sm
                      ${done   ? 'bg-green-50 border-green-400 text-green-600' : ''}
                      ${active ? 'bg-blue-50 border-blue-400 text-blue-600' : ''}
                      ${future ? 'bg-white border-gray-200 text-gray-300' : ''}`}
                    >
                      <i className={`ti ${s.icon} text-sm`} aria-hidden="true" />
                    </div>
                  </div>
                  <div className={`text-center mt-2 ${future?'opacity-40':''}`}>
                    <div className="text-xs font-medium text-gray-700">{s.label}</div>
                    <div className="text-xs text-gray-400">{s.en}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* TIMELINE */}
        <div className="card mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-4">Timeline</h3>
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5 shrink-0" />
              <div>
                <div className="text-sm font-medium text-gray-800">Application submitted</div>
                <div className="text-xs text-gray-400">Today, 10:32 AM — Free plan</div>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-400 mt-1.5 shrink-0" />
              <div>
                <div className="text-sm font-medium text-gray-800">Under review by admin</div>
                <div className="text-xs text-gray-400">Expected response: within 24 hours</div>
              </div>
            </div>
            <div className="flex gap-3 opacity-40">
              <div className="w-2 h-2 rounded-full bg-gray-300 mt-1.5 shrink-0" />
              <div>
                <div className="text-sm text-gray-500">Visit scheduling</div>
                <div className="text-xs text-gray-400">Pending admin approval</div>
              </div>
            </div>
          </div>
        </div>

        {/* UPGRADE NUDGE */}
        <div className="card border-[#C4622D20]">
          <h3 className="text-sm font-medium text-gray-900 mb-2 flex items-center gap-2">
            <i className="ti ti-rocket text-[#C4622D]" aria-hidden="true" /> Θέλεις πιο γρήγορη εξυπηρέτηση;
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            Upgrade to Boost (€49) for 4h review and priority queue, or VIP (€149) for instant review and a dedicated advisor.
          </p>
          <Link href="/apply" className="btn-terra">
            <i className="ti ti-star" aria-hidden="true" /> Upgrade to Premium
          </Link>
        </div>

      </main>
    </>
  )
}
