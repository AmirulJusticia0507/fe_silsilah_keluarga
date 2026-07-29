'use client'
import Sidebar from './Sidebar'
import { useRequireAuth } from '@/hooks/useAuth'

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { loading, isAuthenticated } = useRequireAuth()

  if (loading || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-paper">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-wood border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-ink/50 font-body">Memuat...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-paper-dark flex">
      <Sidebar />
      <main className="flex-1 lg:ml-60 min-h-screen">
        <div className="p-6 lg:p-8 animate-fade-in">
          {children}
        </div>
      </main>
    </div>
  )
}
