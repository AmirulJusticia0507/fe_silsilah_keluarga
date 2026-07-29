'use client'
import { useState } from 'react'
import type { Person } from '@/types'

interface PersonFormProps {
  familyId: number
  initial?: Partial<Person>
  onSubmit: (data: Partial<Person>) => Promise<void>
  loading?: boolean
}

export default function PersonForm({ familyId, initial, onSubmit, loading }: PersonFormProps) {
  const [form, setForm] = useState({
    full_name: initial?.full_name ?? '',
    gender: initial?.gender ?? 'L',
    birth_date: initial?.birth_date?.slice(0, 10) ?? '',
    death_date: initial?.death_date?.slice(0, 10) ?? '',
  })

  const set = (key: string, val: string) => setForm(f => ({ ...f, [key]: val }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await onSubmit({
      family_id: familyId,
      full_name: form.full_name,
      gender: form.gender as 'L' | 'P',
      birth_date: form.birth_date || null,
      death_date: form.death_date || null,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="label mb-1.5 block">Nama Lengkap *</label>
        <input className="input-field" placeholder="cth: Ahmad Santoso" value={form.full_name}
          onChange={e => set('full_name', e.target.value)} required />
      </div>

      <div>
        <label className="label mb-1.5 block">Jenis Kelamin *</label>
        <div className="flex gap-3">
          {(['L', 'P'] as const).map(g => (
            <label key={g} className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border cursor-pointer transition-all
              ${form.gender === g ? 'border-wood bg-wood/8 text-wood font-medium' : 'border-wood/20 text-ink/50 hover:border-wood/40'}`}>
              <input type="radio" name="gender" value={g} checked={form.gender === g}
                onChange={() => set('gender', g)} className="sr-only" />
              <span>{g === 'L' ? '♂ Laki-laki' : '♀ Perempuan'}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label mb-1.5 block">Tanggal Lahir</label>
          <input type="date" className="input-field" value={form.birth_date}
            onChange={e => set('birth_date', e.target.value)} />
        </div>
        <div>
          <label className="label mb-1.5 block">Tanggal Wafat</label>
          <input type="date" className="input-field" value={form.death_date}
            onChange={e => set('death_date', e.target.value)} />
        </div>
      </div>

      <button type="submit" disabled={loading} className="btn-primary w-full mt-1">
        {loading ? 'Menyimpan...' : initial?.id ? 'Simpan Perubahan' : 'Tambah Anggota'}
      </button>
    </form>
  )
}
