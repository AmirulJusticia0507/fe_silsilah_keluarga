'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { TreePine, Eye, EyeOff } from 'lucide-react'
import toast from 'react-hot-toast'
import api from '@/lib/api'
import { setAuth } from '@/lib/auth'
import type { AuthResponse } from '@/types'

export default function LoginPage() {
  const router = useRouter()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await api.post<AuthResponse>('/auth/login', form)
      setAuth(res.data.data.token, res.data.data.user)
      toast.success(`Selamat datang, ${res.data.data.user.name}!`)
      router.push('/families')
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: string } } })?.response?.data?.error ?? 'Login gagal'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-paper-dark flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-ink items-center justify-center p-12 relative overflow-hidden">
        {/* Subtle pattern */}
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #C9A96E 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <div className="relative text-center">
          <div className="w-20 h-20 rounded-3xl bg-wood mx-auto flex items-center justify-center mb-8">
            <TreePine size={36} className="text-paper" />
          </div>
          <h1 className="font-display text-4xl font-bold text-paper mb-4 leading-tight">
            Silsilah<br/>Keluarga
          </h1>
          <p className="text-paper/50 font-body text-base max-w-xs mx-auto leading-relaxed">
            Abadikan kisah keluarga Anda. Dari generasi ke generasi.
          </p>
          {/* Decorative tree lines */}
          <div className="mt-12 opacity-20">
            <svg width="200" height="100" viewBox="0 0 200 100" className="mx-auto">
              <line x1="100" y1="0" x2="100" y2="30" stroke="#C9A96E" strokeWidth="1.5"/>
              <line x1="100" y1="30" x2="40" y2="60" stroke="#C9A96E" strokeWidth="1.5"/>
              <line x1="100" y1="30" x2="160" y2="60" stroke="#C9A96E" strokeWidth="1.5"/>
              <line x1="40" y1="60" x2="20" y2="90" stroke="#C9A96E" strokeWidth="1.5"/>
              <line x1="40" y1="60" x2="60" y2="90" stroke="#C9A96E" strokeWidth="1.5"/>
              <line x1="160" y1="60" x2="140" y2="90" stroke="#C9A96E" strokeWidth="1.5"/>
              <line x1="160" y1="60" x2="180" y2="90" stroke="#C9A96E" strokeWidth="1.5"/>
              {[100, 40, 160, 20, 60, 140, 180].map((cx, i) => {
                const cy = i === 0 ? 0 : i < 3 ? 60 : 90
                return <circle key={i} cx={cx} cy={cy} r="4" fill="#C9A96E"/>
              })}
            </svg>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-xl bg-wood flex items-center justify-center">
              <TreePine size={18} className="text-paper" />
            </div>
            <span className="font-display font-semibold text-ink text-lg">Silsilah Keluarga</span>
          </div>

          <h2 className="font-display text-3xl font-bold text-ink mb-1">Masuk</h2>
          <p className="text-ink/50 font-body text-sm mb-8">Lanjutkan perjalanan keluarga Anda</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label mb-1.5 block">Email</label>
              <input type="email" className="input-field" placeholder="nama@email.com"
                value={form.email} onChange={e => set('email', e.target.value)} required />
            </div>
            <div>
              <label className="label mb-1.5 block">Password</label>
              <div className="relative">
                <input type={showPw ? 'text' : 'password'} className="input-field pr-10"
                  placeholder="••••••••" value={form.password}
                  onChange={e => set('password', e.target.value)} required />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/35 hover:text-ink transition-colors">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
              {loading ? 'Memproses...' : 'Masuk'}
            </button>
          </form>

          <p className="text-center text-sm text-ink/50 mt-6">
            Belum punya akun?{' '}
            <Link href="/auth/register" className="text-wood font-medium hover:underline">Daftar sekarang</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
