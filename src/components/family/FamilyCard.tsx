'use client'
import Link from 'next/link'
import { Users, ChevronRight, Trash2 } from 'lucide-react'
import type { Family } from '@/types'

interface FamilyCardProps {
  family: Family
  onDelete: (id: number) => void
}

export default function FamilyCard({ family, onDelete }: FamilyCardProps) {
  return (
    <div className="card group relative overflow-hidden">
      {/* Garis dekorasi emas kiri */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-gold/60 via-gold to-gold/60 rounded-l-xl" />

      <div className="p-5 pl-6">
        <div className="flex items-start justify-between gap-3">
          <Link href={`/families/${family.id}`} className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-wood/10 flex items-center justify-center flex-shrink-0">
                <Users size={18} className="text-wood" />
              </div>
              <div className="min-w-0">
                <h3 className="font-display font-semibold text-ink text-base leading-tight truncate">
                  {family.family_name}
                </h3>
              </div>
            </div>
            {family.description && (
              <p className="text-sm text-ink/55 line-clamp-2 mb-3 font-body">{family.description}</p>
            )}
            <div className="flex items-center text-wood text-xs font-medium gap-1 group-hover:gap-1.5 transition-all">
              Lihat silsilah <ChevronRight size={13} />
            </div>
          </Link>

          <button
            onClick={(e) => { e.preventDefault(); onDelete(family.id) }}
            className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-ink/30 hover:text-red-500 hover:bg-red-50 transition-all duration-150 flex-shrink-0"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  )
}
