'use client'
import { useEffect, useState } from 'react'
import { Plus, Users } from 'lucide-react'
import toast from 'react-hot-toast'
import Swal from 'sweetalert2'
import api from '@/lib/api'
import type { Family } from '@/types'
import FamilyCard from '@/components/family/FamilyCard'
import FamilyForm from '@/components/family/FamilyForm'
import Modal from '@/components/ui/Modal'
import EmptyState from '@/components/ui/EmptyState'
import { useAuth } from '@/hooks/useAuth'

export default function FamiliesPage() {
  const { user } = useAuth()
  const [families, setFamilies] = useState<Family[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreate, setShowCreate] = useState(false)
  const [creating, setCreating] = useState(false)

  const fetchFamilies = async () => {
    try {
      const res = await api.get('/families')
      setFamilies(res.data.data ?? [])
    } catch {
      toast.error('Gagal memuat data keluarga')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchFamilies() }, [])

  const handleCreate = async (data: { family_name: string; description: string }) => {
    setCreating(true)
    try {
      await api.post('/families', data)
      toast.success('Keluarga berhasil dibuat!')
      setShowCreate(false)
      fetchFamilies()
    } catch (err: unknown) {
      toast.error((err as { response?: { data?: { error?: string } } })?.response?.data?.error ?? 'Gagal membuat keluarga')
    } finally {
      setCreating(false)
    }
  }

  const handleDelete = async (id: number) => {
    const result = await Swal.fire({
      title: 'Hapus keluarga?',
      text: 'Semua anggota dan relasi ikut terhapus.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Ya, hapus',
      cancelButtonText: 'Batal',
      confirmButtonColor: '#DC2626',
    })
    if (!result.isConfirmed) return
    try {
      await api.delete(`/families/${id}`)
      toast.success('Keluarga dihapus')
      setFamilies(f => f.filter(x => x.id !== id))
    } catch {
      toast.error('Gagal menghapus')
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="label mb-1">Selamat datang</p>
          <h1 className="font-display text-3xl font-bold text-ink">{user?.name ?? '—'}</h1>
          <p className="text-ink/50 text-sm mt-1 font-body">
            {families.length} keluarga terdaftar
          </p>
        </div>
        <button onClick={() => setShowCreate(true)} className="btn-primary flex items-center gap-2">
          <Plus size={16} />
          Keluarga Baru
        </button>
      </div>

      {/* Divider ornament */}
      <div className="flex items-center gap-3 mb-7">
        <div className="flex-1 h-px bg-wood/15" />
        <div className="w-1.5 h-1.5 rounded-full bg-gold" />
        <div className="w-1 h-1 rounded-full bg-gold/50" />
        <div className="flex-1 h-px bg-wood/15" />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="card p-5 animate-pulse">
              <div className="h-4 bg-wood/10 rounded w-1/2 mb-3" />
              <div className="h-3 bg-wood/8 rounded w-3/4" />
            </div>
          ))}
        </div>
      ) : families.length === 0 ? (
        <EmptyState
          icon={Users}
          title="Belum ada keluarga"
          description="Mulai dokumentasikan silsilah keluarga Anda dengan membuat data keluarga pertama."
          action={
            <button onClick={() => setShowCreate(true)} className="btn-primary flex items-center gap-2 mx-auto">
              <Plus size={15} /> Buat Keluarga Pertama
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-slide-up">
          {families.map(f => (
            <FamilyCard key={f.id} family={f} onDelete={handleDelete} />
          ))}
        </div>
      )}

      <Modal open={showCreate} onClose={() => setShowCreate(false)} title="Buat Keluarga Baru">
        <FamilyForm onSubmit={handleCreate} loading={creating} />
      </Modal>
    </div>
  )
}
