'use client'
import { Pencil, Trash2, Calendar, Camera } from 'lucide-react'
import Avatar from '@/components/ui/Avatar'
import { formatDate, getAge } from '@/lib/utils'
import type { Person } from '@/types'

interface PersonCardProps {
  person: Person
  onEdit: (p: Person) => void
  onDelete: (id: number) => void
  onUploadPhoto: (p: Person) => void
}

export default function PersonCard({ person, onEdit, onDelete, onUploadPhoto }: PersonCardProps) {
  return (
    <div className="card group p-4">
      <div className="flex items-start gap-3">
        <div className="relative">
          <Avatar name={person.full_name} photo={person.photo} gender={person.gender} size="lg" />
          <button
            onClick={() => onUploadPhoto(person)}
            className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-wood flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
          >
            <Camera size={11} className="text-paper" />
          </button>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-display font-semibold text-ink text-base leading-tight">{person.full_name}</h3>
              <span className={person.gender === 'L' ? 'badge-L mt-1' : 'badge-P mt-1'}>
                {person.gender === 'L' ? '♂ Laki-laki' : '♀ Perempuan'}
              </span>
            </div>
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
              <button onClick={() => onEdit(person)} className="p-1.5 rounded-lg text-ink/40 hover:text-wood hover:bg-wood/8 transition-all">
                <Pencil size={14} />
              </button>
              <button onClick={() => onDelete(person.id)} className="p-1.5 rounded-lg text-ink/40 hover:text-red-500 hover:bg-red-50 transition-all">
                <Trash2 size={14} />
              </button>
            </div>
          </div>

          {person.birth_date && (
            <div className="flex items-center gap-1.5 mt-2 text-xs text-ink/50">
              <Calendar size={11} />
              <span>{formatDate(person.birth_date)}</span>
              {!person.death_date && <span className="text-ink/35">· {getAge(person.birth_date)}</span>}
            </div>
          )}
          {person.death_date && (
            <div className="text-xs text-ink/40 mt-0.5">
              Wafat {formatDate(person.death_date)} · {getAge(person.birth_date, person.death_date)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
