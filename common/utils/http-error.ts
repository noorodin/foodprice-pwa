import { isAxiosError } from "axios"

export function getHttpErrorStatus(error: unknown): number | undefined {
  return isAxiosError(error) ? error.response?.status : undefined
}

export function isServerError(error: unknown): boolean {
  const status = getHttpErrorStatus(error)
  return status !== undefined && status >= 500
}
