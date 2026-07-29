// ─── Auth ────────────────────────────────────────────────────────────────────
export interface User {
  id: number
  uuid: string
  name: string
  email: string
  created_at: string
}

export interface AuthResponse {
  message: string
  data: {
    token: string
    user: User
  }
}

// ─── Family ───────────────────────────────────────────────────────────────────
export interface Family {
  id: number
  user_id: number
  family_name: string
  description: string
  owner_id: number
}

// ─── Person ───────────────────────────────────────────────────────────────────
export interface Person {
  id: number
  family_id: number
  full_name: string
  gender: 'L' | 'P'
  birth_date: string | null
  death_date: string | null
  photo: string | null
  created_at: string
}

// ─── Marriage ─────────────────────────────────────────────────────────────────
export interface Marriage {
  id: number
  person1_id: number
  person2_id: number
  marriage_date: string | null
  divorce_date: string | null
  status: 'married' | 'divorced'
  person1?: Person
  person2?: Person
}

// ─── ParentChild ─────────────────────────────────────────────────────────────
export interface ParentChild {
  id: number
  parent_id: number
  child_id: number
  relationship_type: 'biological' | 'adopted'
  parent?: Person
  child?: Person
}

// ─── Family Tree ─────────────────────────────────────────────────────────────
export interface TreeNode {
  id: number
  full_name: string
  gender: string
  birth_date: string | null
  death_date: string | null
  photo: string | null
  spouses?: TreeNode[]
  children?: TreeNode[]
}

export interface FamilyTree {
  family_id: number
  family_name: string
  roots: TreeNode[]
}

// ─── API Response wrapper ─────────────────────────────────────────────────────
export interface ApiResponse<T> {
  message?: string
  data: T
  error?: string
}
