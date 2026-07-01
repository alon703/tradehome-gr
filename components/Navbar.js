import Link from 'next/link'
import { useRouter } from 'next/router'

const links = [
  { href: '/',        label: 'Home',       icon: 'ti-home' },
  { href: '/apply',   label: 'Apply',      icon: 'ti-send' },
  { href: '/status',  label: 'My Status',  icon: 'ti-clock' },
  { href: '/catalog', label: 'Properties', icon: 'ti-building' },
]

export default function Navbar() {
  const { pathname } = useRouter()

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 flex items-center justify-between h-14">
        <Link href="/" className="text-base font-semibold text-gray-900">
          Trade<span className="text-[#C4622D]">Home</span>
          <span className="text-xs text-gray-400 ml-1 font-normal">Αλλάζω Σπίτι</span>
        </Link>
        <div className="flex gap-1">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors
                ${pathname === l.href
                  ? 'bg-gray-100 text-gray-900 font-medium'
                  : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
                }`}
            >
              <i className={`ti ${l.icon} text-base`} aria-hidden="true" />
              <span className="hidden sm:inline">{l.label}</span>
            </Link>
          ))}
          <Link
            href="/admin"
            className="ml-2 btn-primary text-xs py-1.5 px-3"
          >
            <i className="ti ti-layout-dashboard" aria-hidden="true" />
            <span className="hidden sm:inline">Admin</span>
          </Link>
        </div>
      </div>
    </nav>
  )
}
