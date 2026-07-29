import { clsx, type ClassValue } from 'clsx'

export const cn = (...inputs: ClassValue[]) => clsx(...inputs)

export const formatDate = (dateStr: string | null): string => {
  if (!dateStr) return '—'
  try {
    return new Date(dateStr).toLocaleDateString('id-ID', {
      day: 'numeric', month: 'long', year: 'numeric',
    })
  } catch {
    return dateStr
  }
}

export const getAge = (birthDate: string | null, deathDate?: string | null): string => {
  if (!birthDate) return ''
  const birth = new Date(birthDate)
  const end = deathDate ? new Date(deathDate) : new Date()
  const age = Math.floor((end.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24 * 365.25))
  return `${age} tahun`
}

export const getPhotoUrl = (photo: string | null): string => {
  if (!photo) return ''
  if (photo.startsWith('http')) return photo
  return `${process.env.NEXT_PUBLIC_API_URL?.replace('/api/v1', '')}/${photo}`
}

export const getInitials = (name: string): string => {
  return name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase()
}
