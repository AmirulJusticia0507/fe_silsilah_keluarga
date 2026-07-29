'use client'
import { useState } from 'react'
import type { Family } from '@/types'

interface FamilyFormProps {
  initial?: Partial<Family>
  onSubmit: (data: { family_name: string; description: string }) => Promise<void>
  loading?: boolean
}

export default function FamilyForm({ initial, onSubmit, loading }: FamilyFormProps) {
  const [name, setName] = useState(initial?.family_name ?? '')
  const [desc, setDesc] = useState(initial?.description ?? '')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await onSubmit({ family_name: name, description: desc })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="label mb-1.5 block">Nama Keluarga *</label>
        <input
          className="input-field"
          placeholder="cth: Keluarga Besar Santoso"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
      </div>
      <div>
        <label className="label mb-1.5 block">Deskripsi</label>
        <textarea
          className="input-field resize-none"
          rows={3}
          placeholder="Catatan singkat tentang keluarga ini..."
          value={desc}
          onChange={e => setDesc(e.target.value)}
        />
      </div>
      <div className="flex gap-3 pt-1">
        <button type="submit" disabled={loading} className="btn-primary flex-1">
          {loading ? 'Menyimpan...' : initial?.id ? 'Simpan Perubahan' : 'Buat Keluarga'}
        </button>
      </div>
    </form>
  )
}
