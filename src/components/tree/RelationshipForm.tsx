'use client'
import { useState } from 'react'
import type { Person } from '@/types'

interface RelationshipFormProps {
  people: Person[]
  type: 'marriage' | 'parent_child'
  onSubmit: (data: Record<string, unknown>) => Promise<void>
  loading?: boolean
}

export default function RelationshipForm({ people, type, onSubmit, loading }: RelationshipFormProps) {
  const [form, setForm] = useState({
    person1_id: '',
    person2_id: '',
    parent_id: '',
    child_id: '',
    marriage_date: '',
    relationship_type: 'biological',
  })

  const set = (key: string, val: string) => setForm(f => ({ ...f, [key]: val }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (type === 'marriage') {
      await onSubmit({
        person1_id: Number(form.person1_id),
        person2_id: Number(form.person2_id),
        marriage_date: form.marriage_date || null,
      })
    } else {
      await onSubmit({
        parent_id: Number(form.parent_id),
        child_id: Number(form.child_id),
        relationship_type: form.relationship_type,
      })
    }
  }

  const personOptions = people.map(p => (
    <option key={p.id} value={p.id}>{p.full_name} ({p.gender === 'L' ? 'L' : 'P'})</option>
  ))

  if (type === 'marriage') {
    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label mb-1.5 block">Pasangan 1 *</label>
          <select className="input-field" value={form.person1_id} onChange={e => set('person1_id', e.target.value)} required>
            <option value="">— Pilih orang —</option>
            {personOptions}
          </select>
        </div>
        <div>
          <label className="label mb-1.5 block">Pasangan 2 *</label>
          <select className="input-field" value={form.person2_id} onChange={e => set('person2_id', e.target.value)} required>
            <option value="">— Pilih orang —</option>
            {personOptions}
          </select>
        </div>
        <div>
          <label className="label mb-1.5 block">Tanggal Menikah</label>
          <input type="date" className="input-field" value={form.marriage_date} onChange={e => set('marriage_date', e.target.value)} />
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? 'Menyimpan...' : 'Catat Pernikahan'}
        </button>
      </form>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="label mb-1.5 block">Orang Tua *</label>
        <select className="input-field" value={form.parent_id} onChange={e => set('parent_id', e.target.value)} required>
          <option value="">— Pilih orang tua —</option>
          {personOptions}
        </select>
      </div>
      <div>
        <label className="label mb-1.5 block">Anak *</label>
        <select className="input-field" value={form.child_id} onChange={e => set('child_id', e.target.value)} required>
          <option value="">— Pilih anak —</option>
          {personOptions}
        </select>
      </div>
      <div>
        <label className="label mb-1.5 block">Jenis Relasi</label>
        <div className="flex gap-3">
          {(['biological', 'adopted'] as const).map(rt => (
            <label key={rt} className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border cursor-pointer transition-all
              ${form.relationship_type === rt ? 'border-wood bg-wood/8 text-wood font-medium' : 'border-wood/20 text-ink/50 hover:border-wood/40'}`}>
              <input type="radio" name="rel_type" value={rt} checked={form.relationship_type === rt}
                onChange={() => set('relationship_type', rt)} className="sr-only" />
              {rt === 'biological' ? 'Kandung' : 'Adopsi'}
            </label>
          ))}
        </div>
      </div>
      <button type="submit" disabled={loading} className="btn-primary w-full">
        {loading ? 'Menyimpan...' : 'Tambah Relasi'}
      </button>
    </form>
  )
}
