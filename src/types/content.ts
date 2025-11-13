export type ContentT = {
  id: string
  description: string
  youtube_link?: string
  user: {
    id: string
    name: string
  }
  createdAt: string
}

export type CreateContentPayload = {
  description: string
  youtube_link?: string
}

export type UpdateContentPayload = {
  id: string
  description?: string
  youtube_link?: string
}