'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { TreePine, Eye, EyeOff } from 'lucide-react'
import toast from 'react-hot-toast'
import api from '@/lib/api'

export default function RegisterPage() {
  const router = useRouter()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/auth/register', form)
      toast.success('Akun berhasil dibuat! Silakan masuk.')
      router.push('/auth/login')
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: string } } })?.response?.data?.error ?? 'Pendaftaran gagal'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-paper-dark flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-xl bg-wood flex items-center justify-center">
            <TreePine size={18} className="text-paper" />
          </div>
          <span className="font-display font-semibold text-ink text-lg">Silsilah Keluarga</span>
        </div>

        <div className="card p-7">
          <h2 className="font-display text-2xl font-bold text-ink mb-1">Buat Akun</h2>
          <p className="text-ink/50 font-body text-sm mb-6">Mulai dokumentasikan silsilah keluarga Anda</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label mb-1.5 block">Nama Lengkap</label>
              <input className="input-field" placeholder="Ahmad Santoso" value={form.name}
                onChange={e => set('name', e.target.value)} required />
            </div>
            <div>
              <label className="label mb-1.5 block">Email</label>
              <input type="email" className="input-field" placeholder="ahmad@email.com"
                value={form.email} onChange={e => set('email', e.target.value)} required />
            </div>
            <div>
              <label className="label mb-1.5 block">Password</label>
              <div className="relative">
                <input type={showPw ? 'text' : 'password'} className="input-field pr-10"
                  placeholder="Min. 6 karakter" value={form.password}
                  onChange={e => set('password', e.target.value)} required minLength={6} />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/35 hover:text-ink transition-colors">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
              {loading ? 'Memproses...' : 'Daftar'}
            </button>
          </form>

          <p className="text-center text-sm text-ink/50 mt-5">
            Sudah punya akun?{' '}
            <Link href="/auth/login" className="text-wood font-medium hover:underline">Masuk</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
