// src/types.ts

export interface Job {
  id: number
  title: string
  campus: string
  type: string
  department: string
  posted: string
  experience: string
  description: string
  reqId: string
}

export interface NavbarProps {
  setPage: (page: string) => void
}

export interface JobModalProps {
  job: Job | null
  onClose: () => void
}
