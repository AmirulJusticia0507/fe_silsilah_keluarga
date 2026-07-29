'use client'
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Plus, TreePine, ArrowLeft, Pencil, UserPlus, Heart, Users } from 'lucide-react'
import toast from 'react-hot-toast'
import Swal from 'sweetalert2'
import api from '@/lib/api'
import type { Family, Person, Marriage, ParentChild } from '@/types'
import PersonCard from '@/components/person/PersonCard'
import PersonForm from '@/components/person/PersonForm'
import RelationshipForm from '@/components/tree/RelationshipForm'
import Modal from '@/components/ui/Modal'
import EmptyState from '@/components/ui/EmptyState'

type Tab = 'members' | 'marriages' | 'relations'

export default function FamilyDetailPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const familyId = Number(id)

  const [family, setFamily] = useState<Family | null>(null)
  const [people, setPeople] = useState<Person[]>([])
  const [marriages, setMarriages] = useState<Marriage[]>([])
  const [relations, setRelations] = useState<ParentChild[]>([])
  const [tab, setTab] = useState<Tab>('members')
  const [loading, setLoading] = useState(true)

  // Modals
  const [showAddPerson, setShowAddPerson] = useState(false)
  const [showEditPerson, setShowEditPerson] = useState(false)
  const [showAddMarriage, setShowAddMarriage] = useState(false)
  const [showAddRelation, setShowAddRelation] = useState(false)
  const [showUploadPhoto, setShowUploadPhoto] = useState(false)
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null)
  const [formLoading, setFormLoading] = useState(false)

  const fetchAll = async () => {
    try {
      const [famRes, peopleRes] = await Promise.all([
        api.get(`/families/${familyId}`),
        api.get(`/people/family/${familyId}`),
      ])
      setFamily(famRes.data.data)
      const pList: Person[] = peopleRes.data.data ?? []
      setPeople(pList)

      // Fetch marriages per person
      if (pList.length > 0) {
        try {
          const mRes = await api.get(`/marriages/person/${pList[0].id}`)
          setMarriages(mRes.data.data ?? [])
        } catch { /* no marriages yet */ }
        try {
          const rRes = await api.get(`/relations/children/${pList[0].id}`)
          setRelations(rRes.data.data ?? [])
        } catch { /* no relations yet */ }
      }
    } catch {
      toast.error('Gagal memuat data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchAll() }, [familyId])

  // ─── Person CRUD ─────────────────────────────────────────────────────────
  const handleAddPerson = async (data: Partial<Person>) => {
    setFormLoading(true)
    try {
      await api.post('/people', data)
      toast.success('Anggota berhasil ditambahkan!')
      setShowAddPerson(false)
      fetchAll()
    } catch (err: unknown) {
      toast.error((err as { response?: { data?: { error?: string } } })?.response?.data?.error ?? 'Gagal')
    } finally { setFormLoading(false) }
  }

  const handleEditPerson = async (data: Partial<Person>) => {
    if (!selectedPerson) return
    setFormLoading(true)
    try {
      await api.put(`/people/${selectedPerson.id}`, data)
      toast.success('Data berhasil diperbarui!')
      setShowEditPerson(false)
      setSelectedPerson(null)
      fetchAll()
    } catch { toast.error('Gagal') } finally { setFormLoading(false) }
  }

  const handleDeletePerson = async (personId: number) => {
    const result = await Swal.fire({
      title: 'Hapus anggota?',
      text: 'Data anggota ini akan dihapus permanen.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Ya, hapus',
      cancelButtonText: 'Batal',
      confirmButtonColor: '#DC2626',
    })
    if (!result.isConfirmed) return
    try {
      await api.delete(`/people/${personId}`)
      toast.success('Anggota dihapus')
      fetchAll()
    } catch { toast.error('Gagal menghapus') }
  }

  const handleUploadPhoto = async (file: File) => {
    if (!selectedPerson) return
    setFormLoading(true)
    const fd = new FormData()
    fd.append('photo', file)
    try {
      await api.post(`/people/${selectedPerson.id}/photo`, fd, { headers: { 'Content-Type': 'multipart/form-data' } })
      toast.success('Foto berhasil diupload!')
      setShowUploadPhoto(false)
      fetchAll()
    } catch { toast.error('Gagal upload foto') } finally { setFormLoading(false) }
  }

  // ─── Marriage ─────────────────────────────────────────────────────────────
  const handleAddMarriage = async (data: Record<string, unknown>) => {
    setFormLoading(true)
    try {
      await api.post('/marriages', data)
      toast.success('Pernikahan berhasil dicatat!')
      setShowAddMarriage(false)
      fetchAll()
    } catch { toast.error('Gagal') } finally { setFormLoading(false) }
  }

  const handleDeleteMarriage = async (mid: number) => {
    const result = await Swal.fire({
      title: 'Hapus pernikahan?',
      text: 'Data pernikahan ini akan dihapus permanen.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Ya, hapus',
      cancelButtonText: 'Batal',
      confirmButtonColor: '#DC2626',
    })
    if (!result.isConfirmed) return
    try {
      await api.delete(`/marriages/${mid}`)
      toast.success('Data pernikahan dihapus')
      fetchAll()
    } catch { toast.error('Gagal') }
  }

  // ─── Relations ────────────────────────────────────────────────────────────
  const handleAddRelation = async (data: Record<string, unknown>) => {
    setFormLoading(true)
    try {
      await api.post('/relations', data)
      toast.success('Relasi berhasil ditambahkan!')
      setShowAddRelation(false)
      fetchAll()
    } catch { toast.error('Gagal') } finally { setFormLoading(false) }
  }

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-7 h-7 border-2 border-wood border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (!family) return <div className="text-ink/50">Keluarga tidak ditemukan</div>

  const tabs: { key: Tab; label: string; count: number }[] = [
    { key: 'members',   label: 'Anggota',    count: people.length },
    { key: 'marriages', label: 'Pernikahan', count: marriages.length },
    { key: 'relations', label: 'Relasi',     count: relations.length },
  ]

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back + header */}
      <div className="mb-6">
        <Link href="/families" className="inline-flex items-center gap-1.5 text-sm text-ink/45 hover:text-ink mb-4 transition-colors">
          <ArrowLeft size={14} /> Kembali ke daftar
        </Link>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold text-ink">{family.family_name}</h1>
            {family.description && <p className="text-ink/50 mt-1 font-body text-sm">{family.description}</p>}
          </div>
          <Link href={`/families/${familyId}/tree`} className="btn-primary flex items-center gap-2 flex-shrink-0">
            <TreePine size={15} />
            Lihat Pohon
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-paper-dark rounded-xl mb-6 border border-wood/10">
        {tabs.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all duration-150 ${
              tab === t.key ? 'bg-paper text-ink shadow-sm' : 'text-ink/50 hover:text-ink'
            }`}>
            {t.label}
            {t.count > 0 && (
              <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${
                tab === t.key ? 'bg-gold/20 text-wood' : 'bg-ink/8 text-ink/45'
              }`}>{t.count}</span>
            )}
          </button>
        ))}
      </div>

      {/* ── Members tab ─────────────────────────────────────────────────── */}
      {tab === 'members' && (
        <div className="animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <p className="label">{people.length} anggota</p>
            <button onClick={() => setShowAddPerson(true)} className="btn-secondary flex items-center gap-1.5 text-sm">
              <UserPlus size={14} /> Tambah Anggota
            </button>
          </div>
          {people.length === 0 ? (
            <EmptyState icon={Users} title="Belum ada anggota"
              description="Tambahkan anggota keluarga pertama untuk memulai."
              action={<button onClick={() => setShowAddPerson(true)} className="btn-primary flex items-center gap-2 mx-auto"><Plus size={14} /> Tambah</button>}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {people.map(p => (
                <PersonCard key={p.id} person={p}
                  onEdit={person => { setSelectedPerson(person); setShowEditPerson(true) }}
                  onDelete={handleDeletePerson}
                  onUploadPhoto={person => { setSelectedPerson(person); setShowUploadPhoto(true) }}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── Marriages tab ────────────────────────────────────────────────── */}
      {tab === 'marriages' && (
        <div className="animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <p className="label">{marriages.length} pernikahan tercatat</p>
            <button onClick={() => setShowAddMarriage(true)} className="btn-secondary flex items-center gap-1.5 text-sm">
              <Heart size={14} /> Tambah Pernikahan
            </button>
          </div>
          {marriages.length === 0 ? (
            <EmptyState icon={Heart} title="Belum ada data pernikahan"
              description="Catat relasi pernikahan antar anggota keluarga."
              action={<button onClick={() => setShowAddMarriage(true)} className="btn-primary flex items-center gap-2 mx-auto"><Plus size={14} /> Tambah</button>}
            />
          ) : (
            <div className="space-y-3">
              {marriages.map(m => (
                <div key={m.id} className="card p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-4">
                    <span className="font-medium text-ink">{m.person1?.full_name ?? `ID ${m.person1_id}`}</span>
                    <Heart size={13} className="text-rose-400 flex-shrink-0" />
                    <span className="font-medium text-ink">{m.person2?.full_name ?? `ID ${m.person2_id}`}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${m.status === 'married' ? 'bg-leaf/10 text-leaf' : 'bg-ink/8 text-ink/50'}`}>
                      {m.status === 'married' ? 'Menikah' : 'Cerai'}
                    </span>
                    <button onClick={() => handleDeleteMarriage(m.id)} className="text-ink/30 hover:text-red-500 transition-colors text-xs">Hapus</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── Relations tab ────────────────────────────────────────────────── */}
      {tab === 'relations' && (
        <div className="animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <p className="label">{relations.length} relasi orang tua-anak</p>
            <button onClick={() => setShowAddRelation(true)} className="btn-secondary flex items-center gap-1.5 text-sm">
              <Plus size={14} /> Tambah Relasi
            </button>
          </div>
          {relations.length === 0 ? (
            <EmptyState icon={Users} title="Belum ada relasi"
              description="Tambahkan relasi orang tua-anak untuk menyusun pohon silsilah."
              action={<button onClick={() => setShowAddRelation(true)} className="btn-primary flex items-center gap-2 mx-auto"><Plus size={14} /> Tambah</button>}
            />
          ) : (
            <div className="space-y-3">
              {relations.map(r => (
                <div key={r.id} className="card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-ink/50">Orang tua:</span>
                    <span className="font-medium text-ink">{r.parent?.full_name ?? `ID ${r.parent_id}`}</span>
                    <span className="text-ink/30">→</span>
                    <span className="text-ink/50">Anak:</span>
                    <span className="font-medium text-ink">{r.child?.full_name ?? `ID ${r.child_id}`}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${r.relationship_type === 'biological' ? 'bg-wood/10 text-wood' : 'bg-gold/15 text-wood'}`}>
                      {r.relationship_type === 'biological' ? 'Kandung' : 'Adopsi'}
                    </span>
                  </div>
                  <button onClick={async () => {
                    const res = await Swal.fire({ title:'Hapus relasi?', text:'Relasi ini akan dihapus permanen.', icon:'warning', showCancelButton:true, confirmButtonText:'Ya, hapus', cancelButtonText:'Batal', confirmButtonColor:'#DC2626' })
                    if (!res.isConfirmed) return
                    await api.delete(`/relations/${r.id}`); toast.success('Relasi dihapus'); fetchAll()
                  }} className="text-ink/30 hover:text-red-500 transition-colors text-xs">Hapus</button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── Modals ────────────────────────────────────────────────────────── */}
      <Modal open={showAddPerson} onClose={() => setShowAddPerson(false)} title="Tambah Anggota Keluarga">
        <PersonForm familyId={familyId} onSubmit={handleAddPerson} loading={formLoading} />
      </Modal>

      <Modal open={showEditPerson} onClose={() => { setShowEditPerson(false); setSelectedPerson(null) }} title="Edit Anggota">
        {selectedPerson && (
          <PersonForm familyId={familyId} initial={selectedPerson} onSubmit={handleEditPerson} loading={formLoading} />
        )}
      </Modal>

      <Modal open={showUploadPhoto} onClose={() => setShowUploadPhoto(false)} title="Upload Foto">
        <UploadPhotoForm onSubmit={handleUploadPhoto} loading={formLoading} personName={selectedPerson?.full_name} />
      </Modal>

      <Modal open={showAddMarriage} onClose={() => setShowAddMarriage(false)} title="Catat Pernikahan">
        <RelationshipForm people={people} type="marriage" onSubmit={handleAddMarriage} loading={formLoading} />
      </Modal>

      <Modal open={showAddRelation} onClose={() => setShowAddRelation(false)} title="Tambah Relasi Orang Tua-Anak">
        <RelationshipForm people={people} type="parent_child" onSubmit={handleAddRelation} loading={formLoading} />
      </Modal>
    </div>
  )
}

function UploadPhotoForm({ onSubmit, loading, personName }: {
  onSubmit: (file: File) => void; loading?: boolean; personName?: string
}) {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    if (!f) return
    setFile(f)
    setPreview(URL.createObjectURL(f))
  }

  return (
    <div className="space-y-4">
      {personName && <p className="text-sm text-ink/60">Foto untuk: <span className="font-medium text-ink">{personName}</span></p>}
      {preview && (
        <div className="w-24 h-24 rounded-full overflow-hidden mx-auto border-2 border-gold/40">
          <img src={preview} alt="preview" className="w-full h-full object-cover" />
        </div>
      )}
      <label className="block">
        <span className="label mb-1.5 block">Pilih Foto (JPG/PNG/WebP)</span>
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleFile}
          className="block w-full text-sm text-ink/60 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-sm file:bg-wood/10 file:text-wood hover:file:bg-wood/15 cursor-pointer" />
      </label>
      <button onClick={() => file && onSubmit(file)} disabled={!file || loading}
        className="btn-primary w-full">
        {loading ? 'Mengupload...' : 'Upload Foto'}
      </button>
    </div>
  )
}
