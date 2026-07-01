import { useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import Navbar from '../components/Navbar'

const PROPERTIES = [
  { id:'p1', emoji:'🏠', title:'Δάφνη – 3 δωμάτια',           addr:'Ιδράς 11, Δάφνη',             sqm:72,  floor:'2ος', year:2024, price:185000, status:'available' },
  { id:'p2', emoji:'🏢', title:'Ζωγράφου – 2 δωμάτια',        addr:'Ζωγράφου 211',                  sqm:58,  floor:'3ος', year:2024, price:155000, status:'available' },
  { id:'p3', emoji:'🏗️', title:'Δάφνη – 4 δωμάτια',           addr:'Αρτεμωνος 84, Δάφνη',          sqm:88,  floor:'4ος', year:2025, price:220000, status:'soon'      },
  { id:'p4', emoji:'🏠', title:'Άγιος Δημήτριος – 3 δωμάτια', addr:'Θ. Σοφούλη 53',                sqm:68,  floor:'1ος', year:2024, price:175000, status:'available' },
]

function fmt(n) { return '€' + n.toLocaleString('el-GR') }

export default function Catalog() {
  const [selected, setSelected] = useState(null)

  return (
    <>
      <Head><title>Διαθέσιμα διαμερίσματα – TradeHome</title></Head>
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-medium text-gray-900 mb-1">Διαθέσιμα διαμερίσματα</h1>
        <p className="text-sm text-gray-400 mb-8">Available properties — all fully renovated and move-in ready</p>

        <div className="grid grid-cols-2 gap-4">
          {PROPERTIES.map(p => (
            <div
              key={p.id}
              onClick={() => setSelected(p.id===selected ? null : p.id)}
              className={`bg-white border rounded-xl overflow-hidden cursor-pointer transition-all
                ${selected===p.id ? 'border-[#C4622D] ring-1 ring-[#C4622D]' : 'border-gray-200 hover:border-gray-300'}`}
            >
              <div className="h-28 bg-gray-50 flex items-center justify-center text-4xl">{p.emoji}</div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="text-sm font-medium text-gray-900">{p.title}</h3>
                  {p.status==='available'
                    ? <span className="badge-available">Διαθέσιμο</span>
                    : <span className="badge-soon">Υπό κατασκευή</span>
                  }
                </div>
                <p className="text-xs text-gray-400 mb-1">{p.addr}</p>
                <p className="text-xs text-gray-400 mb-3">
                  {p.sqm} τ.μ. · {p.floor} όροφος · Ανακαίνιση {p.year}
                </p>
                <div className="text-base font-medium text-[#1A3A5C]">{fmt(p.price)}</div>
              </div>
            </div>
          ))}
        </div>

        {selected && (() => {
          const p = PROPERTIES.find(x=>x.id===selected)
          return (
            <div className="mt-4 bg-green-50 border border-green-300 rounded-xl p-4 flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-green-800">
                  <i className="ti ti-check mr-1" aria-hidden="true" />
                  Επιλέχθηκε: {p.title} — {fmt(p.price)}
                </div>
                <div className="text-xs text-green-600 mt-0.5">{p.addr}</div>
              </div>
              <Link href="/apply" className="btn-p bg-[#C4622D] border-none hover:bg-[#A0501F] text-sm">
                <i className="ti ti-send" aria-hidden="true" /> Apply for this
              </Link>
            </div>
          )
        })()}
      </main>
    </>
  )
}
