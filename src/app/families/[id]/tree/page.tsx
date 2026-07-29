'use client'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, RefreshCw } from 'lucide-react'
import toast from 'react-hot-toast'
import api from '@/lib/api'
import type { FamilyTree } from '@/types'
import FamilyTreeView from '@/components/tree/FamilyTreeView'

export default function FamilyTreePage() {
  const { id } = useParams<{ id: string }>()
  const familyId = Number(id)
  const [tree, setTree] = useState<FamilyTree | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchTree = async () => {
    setLoading(true)
    try {
      const res = await api.get(`/tree/${familyId}`)
      setTree(res.data.data)
    } catch {
      toast.error('Gagal memuat pohon silsilah')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchTree() }, [familyId])

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <Link href={`/families/${familyId}`} className="inline-flex items-center gap-1.5 text-sm text-ink/45 hover:text-ink mb-3 transition-colors">
            <ArrowLeft size={14} /> Kembali ke detail
          </Link>
          <h1 className="font-display text-3xl font-bold text-ink">
            {tree ? `Pohon Silsilah — ${tree.family_name}` : 'Pohon Silsilah'}
          </h1>
          <p className="text-ink/50 text-sm mt-1 font-body">
            Klik pada anggota untuk melihat detail. Scroll untuk menjelajah.
          </p>
        </div>
        <button onClick={fetchTree} className="btn-ghost flex items-center gap-1.5 text-sm">
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      {/* Divider ornament */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex-1 h-px bg-wood/15" />
        <div className="w-1.5 h-1.5 rounded-full bg-gold" />
        <div className="flex-1 h-px bg-wood/15" />
      </div>

      {loading ? (
        <div className="rounded-xl border border-wood/15 bg-paper-dark flex items-center justify-center h-64">
          <div className="flex flex-col items-center gap-3">
            <div className="w-7 h-7 border-2 border-wood border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-ink/45">Menyusun pohon silsilah...</p>
          </div>
        </div>
      ) : tree ? (
        <FamilyTreeView roots={tree.roots ?? []} />
      ) : (
        <div className="rounded-xl border border-wood/15 bg-paper-dark flex items-center justify-center h-64 text-ink/40">
          Data tidak tersedia
        </div>
      )}

      {/* Legend */}
      <div className="mt-4 flex items-center gap-6 text-xs text-ink/40 font-body">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-sm bg-blue-100 border border-blue-300" />
          Laki-laki
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-sm bg-rose-100 border border-rose-300" />
          Perempuan
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-8 h-px bg-gold/60 border-dashed" style={{ borderTopWidth: 1, borderTopStyle: 'solid' }} />
          Garis keturunan
        </div>
      </div>
    </div>
  )
}
