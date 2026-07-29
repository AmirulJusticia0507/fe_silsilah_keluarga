'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { getUser, isAuthenticated, clearAuth } from '@/lib/auth'
import type { User } from '@/types'

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    setUser(getUser())
    setLoading(false)
  }, [])

  const logout = () => {
    clearAuth()
    router.push('/auth/login')
  }

  return { user, loading, isAuthenticated: isAuthenticated(), logout }
}

export const useRequireAuth = () => {
  const auth = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!auth.loading && !auth.isAuthenticated) {
      router.push('/auth/login')
    }
  }, [auth.loading, auth.isAuthenticated, router])

  return auth
}
