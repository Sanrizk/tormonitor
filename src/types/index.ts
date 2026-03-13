// Global TypeScript types

export interface User {
  id: string
  name: string
  email: string
  image?: string
}

export interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

// Extend Next.js types
declare module 'next' {
  export interface Metadata {
    title?: string | { default: string; template: string }
    description?: string
  }
}
