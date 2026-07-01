import { useState } from 'react'
import Head from 'next/head'
import Navbar from '../components/Navbar'

const INIT_REQUESTS = [
  { id:1, name:'Νίκος Παπαδόπουλος', sub:'Ζωγράφου 80 τ.μ. → Δάφνη Ιδράς 11', time:'09:14', plan:'boost',  status:'new'    },
  { id:2, name:'Μαρία Κωνσταντίνου',  sub:'Παγκράτι 65 τ.μ. → Ζωγράφου 211',     time:'08:47', plan:'vip',    status:'new'    },
  { id:3, name:'Δημήτρης Αλεξίου',    sub:'Δάφνη 90 τ.μ. → Αρτεμωνος 84',        time:'07:30', plan:'free',   status:'review' },
  { id:4, name:'Ελένη Σταματίου',     sub:'Πειραιάς 55 τ.μ. → Θ. Σοφούλη 53',    time:'06:55', plan:'free',   status:'new'    },
  { id:5, name:'Κώστας Μιχαλόπουλος',sub:'Νέα Σμύρνη 70 τ.μ. → Δάφνη Ιδράς 11', time:'06:10', plan:'boost',  status:'new'    },
]

const PLAN_BADGE = {
  free:  null,
  boost: <span className="badge-premium inline-flex items-center gap-1 ml-1"><i className="ti ti-rocket text-xs" aria-hidden="true" /> Boost</span>,
  vip:   <span className="badge-premium inline-flex items-center gap-1 ml-1"><i className="ti ti-crown text-xs" aria-hidden="true" /> VIP</span>,
}

const STATUS_BADGE = {
  new:      <span className="badge-new">New</span>,
  review:   <span className="badge-review">Under review</span>,
  approved: <span className="badge-approved">Approved</span>,
  rejected: <span className="badge-rejected">Rejected</span>,
}

export default function Admin() {
  const [reqs, setReqs] = useState(INIT_REQUESTS)
  const [toast, setToast] = useState(null)
  const [filter, setFilter] = useState('all')

  function showToast(msg) {
    setToast(msg)
    setTimeout(() => setToast(null), 3500)
  }

  function approve(id) {
    setReqs(r => r.map(req => req.id===id ? {...req, status:'approved'} : req))
    const req = reqs.find(r=>r.id===id)
    showToast(`✓ Approved: ${req.name} — confirmation email sent`)
  }

  function reject(id) {
    setReqs(r => r.map(req => req.id===id ? {...req, status:'rejected'} : req))
    showToast('Application rejected')
  }

  const pending   = reqs.filter(r=>r.status==='new'||r.status==='review').length
  const premium   = reqs.filter(r=>r.plan!=='free').length
  const approved  = reqs.filter(r=>r.status==='approved').length

  const filtered = filter==='all' ? reqs
    : filter==='pending' ? reqs.filter(r=>r.status==='new'||r.status==='review')
    : filter==='premium' ? reqs.filter(r=>r.plan!=='free')
    : reqs.filter(r=>r.status===filter)

  return (
    <>
      <Head><title>Admin – TradeHome</title></Head>
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-medium text-gray-900 mb-1">Admin — Applications</h1>
        <p className="text-sm text-gray-400 mb-8">Review, approve or reject incoming trade-in applications</p>

        {/* KPIs */}
        <div className="grid grid-cols-4 gap-3 mb-8">
          {[
            { label:'Pending review', value:pending,  color:'text-amber-600' },
            { label:'Premium apps',   value:premium,  color:'text-purple-600' },
            { label:'Approved today', value:approved, color:'text-green-600' },
            { label:'Total',          value:reqs.length, color:'text-gray-900' },
          ].map(k=>(
            <div key={k.label} className="bg-white border border-gray-200 rounded-xl p-4">
              <div className="text-xs text-gray-400 mb-1">{k.label}</div>
              <div className={`text-2xl font-medium ${k.color}`}>{k.value}</div>
            </div>
          ))}
        </div>

        {/* FILTERS */}
        <div className="flex gap-2 mb-4 flex-wrap">
          {['all','pending','premium','approved','rejected'].map(f=>(
            <button
              key={f}
              onClick={()=>setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs border transition-colors capitalize
                ${filter===f ? 'bg-[#1A3A5C] text-white border-[#1A3A5C]' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* REQUEST LIST */}
        <div className="space-y-3">
          {filtered.map(req => (
            <div key={req.id} className={`bg-white border rounded-xl p-4 transition-all
              ${req.plan!=='free' ? 'border-purple-200' : 'border-gray-200'}
              ${req.status==='approved' ? 'opacity-60' : ''}
              ${req.status==='rejected' ? 'opacity-40' : ''}`}
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="text-sm font-medium text-gray-900">
                    {req.name} {PLAN_BADGE[req.plan]}
                  </div>
                  <div className="text-xs text-gray-400 mt-0.5">{req.sub}</div>
                  <div className="text-xs text-gray-300 mt-0.5">Submitted at {req.time}</div>
                </div>
                {STATUS_BADGE[req.status]}
              </div>

              {(req.status==='new'||req.status==='review') && (
                <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
                  <button
                    onClick={()=>approve(req.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 text-xs font-medium rounded-lg hover:bg-green-100 transition-colors"
                  >
                    <i className="ti ti-check" aria-hidden="true" /> Approve
                  </button>
                  <button
                    onClick={()=>reject(req.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-700 text-xs font-medium rounded-lg hover:bg-red-100 transition-colors"
                  >
                    <i className="ti ti-x" aria-hidden="true" /> Reject
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 text-gray-500 text-xs rounded-lg hover:bg-gray-50 transition-colors">
                    <i className="ti ti-eye" aria-hidden="true" /> View details
                  </button>
                  {req.plan==='free' && (
                    <span className="ml-auto text-xs text-gray-400 self-center">Closing fee: 1.5%</span>
                  )}
                  {req.plan==='boost' && (
                    <span className="ml-auto text-xs text-purple-500 self-center">Paid €49 · Closing 1.2%</span>
                  )}
                  {req.plan==='vip' && (
                    <span className="ml-auto text-xs text-purple-500 self-center">Paid €149 · Closing 1.0%</span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* TOAST */}
        {toast && (
          <div className="fixed bottom-6 right-6 bg-[#1A3A5C] text-white text-sm px-4 py-3 rounded-xl shadow-lg z-50 max-w-xs">
            {toast}
          </div>
        )}
      </main>
    </>
  )
}
