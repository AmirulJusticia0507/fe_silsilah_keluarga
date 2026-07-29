import Image from 'next/image'
import { cn, getInitials, getPhotoUrl } from '@/lib/utils'

interface AvatarProps {
  name: string
  photo?: string | null
  gender?: 'L' | 'P' | string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

const sizes = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-14 h-14 text-base',
  xl: 'w-20 h-20 text-xl',
}

const genderBg = {
  L: 'bg-blue-100 text-blue-700',
  P: 'bg-rose-100 text-rose-700',
}

export default function Avatar({ name, photo, gender = 'L', size = 'md', className }: AvatarProps) {
  const photoUrl = getPhotoUrl(photo ?? null)
  const sizeClass = sizes[size]
  const bgClass = genderBg[gender as 'L' | 'P'] ?? genderBg['L']

  if (photoUrl) {
    return (
      <div className={cn('relative rounded-full overflow-hidden flex-shrink-0', sizeClass, className)}>
        <Image src={photoUrl} alt={name} fill className="object-cover" />
      </div>
    )
  }

  return (
    <div className={cn('rounded-full flex items-center justify-center flex-shrink-0 font-semibold', sizeClass, bgClass, className)}>
      {getInitials(name)}
    </div>
  )
}
