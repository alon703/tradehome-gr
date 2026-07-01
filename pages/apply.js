import { useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import Navbar from '../components/Navbar'

const PLANS = {
  free:  { name: 'Free',  price: 0,   icon: 'ti-user',    sla: '24 hours',  color: 'border-gray-200', closing: 1.5 },
  boost: { name: 'Boost', price: 49,  icon: 'ti-rocket',  sla: '4 hours',   color: 'border-[#C4622D]', closing: 1.2 },
  vip:   { name: 'VIP',   price: 149, icon: 'ti-crown',   sla: '1 hour',    color: 'border-[#1A3A5C]', closing: 1.0 },
}

const PLAN_FEATURES = {
  free:  ['Submit application','24h review SLA','Standard queue',null,null],
  boost: ['Submit application','4h review SLA','Priority queue','SMS + email updates','24h property hold'],
  vip:   ['Submit application','Instant review','Dedicated advisor','48h property hold','Legal doc support'],
}

const PROPERTIES = [
  { id:'p1', label:'Δάφνη – Ιδράς 11',       price:'€185,000' },
  { id:'p2', label:'Ζωγράφου 211',            price:'€155,000' },
  { id:'p3', label:'Αρτεμωνος 84, Δάφνη',    price:'€220,000' },
  { id:'p4', label:'Θ. Σοφούλη 53',           price:'€175,000' },
  { id:'p5', label:'No preference',           price:'' },
]

export default function Apply() {
  const [plan, setPlan]       = useState('free')
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm]       = useState({ name:'', email:'', phone:'', area:'', address:'', sqm:'', year:'', rooms:'3', condition:'Μέτρια', property:'p1' })

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const p = PLANS[plan]
  const successMsg = {
    free:  `Η αίτησή σας παραλήφθηκε και βρίσκεται στην ουρά αξιολόγησης.\n\nYour application is in the standard review queue. Expected response: within 24 hours.\n\nΘα λάβετε email επιβεβαίωσης σύντομα.`,
    boost: `Η αίτησή σας Boost παραλήφθηκε με προτεραιότητα!\n\nPriority review activated. Expected response: within 4 hours. You will receive SMS + email updates at each step.`,
    vip:   `VIP application received — instant review activated!\n\nYour dedicated advisor will contact you within 1 hour. Property hold activated for 48 hours. Legal document support included.`,
  }

  if (submitted) return (
    <>
      <Head><title>Αίτηση ελήφθη – TradeHome</title></Head>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-12">
        <div className="card border-green-300 bg-green-50">
          <div className="flex items-center gap-3 mb-4">
            <i className="ti ti-circle-check text-3xl text-green-600" aria-hidden="true" />
            <div>
              <div className="text-base font-medium text-green-800">Η αίτησή σας ελήφθη!</div>
              <div className="text-sm text-green-600">Application received successfully</div>
            </div>
          </div>
          <p className="text-sm text-green-700 leading-relaxed whitespace-pre-line mb-4">
            {successMsg[plan]}
          </p>
          <div className="border-t border-green-200 pt-3 text-xs text-green-600">
            <i className="ti ti-mail" aria-hidden="true" /> Confirmation sent to: <strong>{form.email || 'your email'}</strong>
          </div>
        </div>

        <div className="flex gap-3 mt-4">
          <Link href="/status" className="btn-primary">
            <i className="ti ti-clock" aria-hidden="true" /> Track my application
          </Link>
          <Link href="/" className="btn-secondary">Back to home</Link>
        </div>
      </main>
    </>
  )

  return (
    <>
      <Head><title>Υποβολή αίτησης – TradeHome</title></Head>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-medium text-gray-900 mb-1">Υποβολή αίτησης trade-in</h1>
        <p className="text-sm text-gray-400 mb-8">Submit your application — free of charge. All applications reviewed within 24 hours.</p>

        <form onSubmit={handleSubmit}>
          {/* PERSONAL */}
          <div className="card">
            <h3 className="text-sm font-medium text-gray-700 mb-4 flex items-center gap-2">
              <i className="ti ti-user text-[#C4622D]" aria-hidden="true" /> Προσωπικά στοιχεία / Personal details
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-gray-500 block mb-1">Ονοματεπώνυμο / Full name *</label>
                <input name="name" value={form.name} onChange={handleChange} required className="input-field" placeholder="Γιώργος Παπαδόπουλος" />
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1">Τηλέφωνο / Phone *</label>
                <input name="phone" value={form.phone} onChange={handleChange} required className="input-field" placeholder="+30 69..." />
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1">Email *</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} required className="input-field" placeholder="email@example.com" />
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1">Περιοχή / Area</label>
                <input name="area" value={form.area} onChange={handleChange} className="input-field" placeholder="π.χ. Ζωγράφου" />
              </div>
            </div>
          </div>

          {/* APARTMENT */}
          <div className="card">
            <h3 className="text-sm font-medium text-gray-700 mb-4 flex items-center gap-2">
              <i className="ti ti-building text-[#C4622D]" aria-hidden="true" /> Το διαμέρισμά σου / Your apartment
            </h3>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label className="text-xs text-gray-500 block mb-1">Διεύθυνση / Address</label>
                <input name="address" value={form.address} onChange={handleChange} className="input-field" placeholder="Οδός, Αριθμός" />
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1">Εμβαδόν (τ.μ.) / Size</label>
                <input name="sqm" type="number" value={form.sqm} onChange={handleChange} className="input-field" placeholder="75" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs text-gray-500 block mb-1">Έτος / Year built</label>
                <input name="year" type="number" value={form.year} onChange={handleChange} className="input-field" placeholder="1980" />
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1">Δωμάτια / Rooms</label>
                <select name="rooms" value={form.rooms} onChange={handleChange} className="input-field">
                  {['1','2','3','4','5+'].map(r=><option key={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1">Κατάσταση / Condition</label>
                <select name="condition" value={form.condition} onChange={handleChange} className="input-field">
                  <option>Χρειάζεται ανακαίνιση</option>
                  <option>Μέτρια</option>
                  <option>Καλή κατάσταση</option>
                </select>
              </div>
            </div>
          </div>

          {/* PREFERENCE */}
          <div className="card">
            <h3 className="text-sm font-medium text-gray-700 mb-4 flex items-center gap-2">
              <i className="ti ti-home text-[#C4622D]" aria-hidden="true" /> Προτίμηση / Preferred property
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-gray-500 block mb-1">Προτιμώμενο διαμέρισμα</label>
                <select name="property" value={form.property} onChange={handleChange} className="input-field">
                  {PROPERTIES.map(p=>(
                    <option key={p.id} value={p.id}>{p.label}{p.price ? ` – ${p.price}` : ''}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1">Ημερομηνία επίσκεψης / Visit date</label>
                <input type="date" className="input-field" />
              </div>
            </div>
          </div>

          {/* PLAN SELECTION */}
          <div className="card">
            <h3 className="text-sm font-medium text-gray-700 mb-4 flex items-center gap-2">
              <i className="ti ti-star text-[#C4622D]" aria-hidden="true" /> Επιλογή πλάνου / Choose your plan
            </h3>
            <div className="grid grid-cols-3 gap-3 mb-4">
              {Object.entries(PLANS).map(([key, pl]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPlan(key)}
                  className={`relative border-2 rounded-xl p-4 text-left transition-all ${plan===key ? pl.color+' bg-gray-50' : 'border-gray-200'}`}
                >
                  {key==='boost' && (
                    <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-[#C4622D] text-white text-xs px-2 py-0.5 rounded whitespace-nowrap">
                      Most popular
                    </div>
                  )}
                  <i className={`ti ${pl.icon} text-lg mb-2 block ${plan===key?'text-[#C4622D]':'text-gray-400'}`} aria-hidden="true" />
                  <div className="text-sm font-medium text-gray-900">{pl.name}</div>
                  <div className="text-lg font-medium text-gray-900 my-1">
                    {pl.price===0 ? 'Free' : `€${pl.price}`}
                  </div>
                  <ul className="text-xs text-gray-500 space-y-1 mt-2">
                    {PLAN_FEATURES[key].map((f,i)=>(
                      <li key={i} className="flex items-center gap-1">
                        <i className={`ti ${f?'ti-check text-green-600':'ti-x text-red-400'} text-xs`} aria-hidden="true" />
                        <span className={f?'':'text-gray-300 line-through'}>{f||['—','—','—','—','—'][i]}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 text-xs text-gray-400">
                    Closing fee: {pl.closing}%
                  </div>
                </button>
              ))}
            </div>
            <div className="bg-blue-50 text-blue-700 text-xs px-3 py-2 rounded-lg flex items-center gap-2">
              <i className="ti ti-info-circle" aria-hidden="true" />
              {plan==='free' && 'Free plan selected — standard 24h review queue. Closing fee: 1.5% on deal completion.'}
              {plan==='boost' && 'Boost selected — priority 4h review + SMS updates. Reduced closing fee: 1.2%.'}
              {plan==='vip' && 'VIP selected — instant review + dedicated advisor + 48h property hold. Best closing fee: 1.0%.'}
            </div>
          </div>

          <button type="submit" className="w-full btn-primary justify-center py-3 text-base">
            <i className="ti ti-send" aria-hidden="true" />
            Υποβολή αίτησης / Submit application
            {p.price > 0 && <span className="ml-1 opacity-80">(€{p.price})</span>}
          </button>
        </form>
      </main>
    </>
  )
}
