'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Users, Home, TreePine, LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import Swal from 'sweetalert2'
import { cn, getInitials } from '@/lib/utils'

const navItems = [
  { href: '/families', icon: Home, label: 'Beranda' },
  { href: '/families', icon: Users, label: 'Keluarga Saya', exact: true },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  const NavContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-wood/15">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-wood flex items-center justify-center">
            <TreePine size={18} className="text-paper" />
          </div>
          <div>
            <p className="font-display font-semibold text-ink text-base leading-tight">Silsilah</p>
            <p className="text-xs text-ink/45 font-body">Keluarga</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <Link
          href="/families"
          onClick={() => setMobileOpen(false)}
          className={cn(
            'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150',
            pathname === '/families' || pathname.startsWith('/families')
              ? 'bg-wood/12 text-wood font-semibold'
              : 'text-ink/60 hover:bg-ink/5 hover:text-ink'
          )}
        >
          <Users size={16} />
          Keluarga Saya
        </Link>
      </nav>

      {/* User */}
      <div className="px-3 py-4 border-t border-wood/15">
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg mb-1">
          <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-semibold text-ink">{user ? getInitials(user.name) : '?'}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-ink truncate">{user?.name}</p>
            <p className="text-xs text-ink/45 truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={async () => {
            const result = await Swal.fire({
              title: 'Keluar?',
              text: 'Anda akan logout dari aplikasi.',
              icon: 'question',
              showCancelButton: true,
              confirmButtonText: 'Ya, keluar',
              cancelButtonText: 'Batal',
              confirmButtonColor: '#DC2626',
            })
            if (result.isConfirmed) logout()
          }}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-ink/55 hover:text-red-600 hover:bg-red-50 transition-all duration-150"
        >
          <LogOut size={15} />
          Keluar
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-lg bg-paper shadow-card"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-ink/20 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar desktop */}
      <aside className={cn(
        'fixed inset-y-0 left-0 z-40 w-60 bg-paper border-r border-wood/15 shadow-[2px_0_12px_rgba(26,18,8,0.06)]',
        'lg:translate-x-0 transition-transform duration-200',
        mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      )}>
        <NavContent />
      </aside>
    </>
  )
}
