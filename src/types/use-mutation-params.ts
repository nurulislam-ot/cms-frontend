export type UseMutationParams<T = unknown> = {
  onSuccess?: (data: T) => void
  onError?: (error: string) => void
}
