import Cookies from 'js-cookie'
import type { User } from '@/types'

export const setAuth = (token: string, user: User) => {
  Cookies.set('token', token, { expires: 1 }) // 1 hari
  Cookies.set('user', JSON.stringify(user), { expires: 1 })
}

export const getToken = (): string | undefined => Cookies.get('token')

export const getUser = (): User | null => {
  const raw = Cookies.get('user')
  if (!raw) return null
  try { return JSON.parse(raw) } catch { return null }
}

export const clearAuth = () => {
  Cookies.remove('token')
  Cookies.remove('user')
}

export const isAuthenticated = (): boolean => !!getToken()
