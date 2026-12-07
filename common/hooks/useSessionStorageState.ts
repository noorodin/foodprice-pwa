"use client"

import {
  type Dispatch,
  type SetStateAction,
  useCallback,
  useSyncExternalStore,
} from "react"

type UseSessionStorageStateOptions<T> = {
  storageKey: string
  initialValue: T
  validate: (value: unknown) => value is T
}

type CachedSessionValue = {
  storedValue: string | null | undefined
  value: unknown
}

const SESSION_STORAGE_CHANGE_EVENT = "session-storage-change"
const cachedSessionValues = new Map<string, CachedSessionValue>()

function getStoredValue<T>({
  storageKey,
  initialValue,
  validate,
}: UseSessionStorageStateOptions<T>) {
  try {
    const storedValue = window.sessionStorage.getItem(storageKey)
    const cachedValue = cachedSessionValues.get(storageKey)

    if (cachedValue?.storedValue === storedValue) {
      return cachedValue.value as T
    }

    const parsedValue: unknown = storedValue ? JSON.parse(storedValue) : null
    const value = validate(parsedValue) ? parsedValue : initialValue

    cachedSessionValues.set(storageKey, { storedValue, value })
    return value
  } catch {
    cachedSessionValues.set(storageKey, {
      storedValue: undefined,
      value: initialValue,
    })
    return initialValue
  }
}

export function useSessionStorageState<T>({
  storageKey,
  initialValue,
  validate,
}: UseSessionStorageStateOptions<T>) {
  const getSnapshot = useCallback(
    () => getStoredValue({ storageKey, initialValue, validate }),
    [initialValue, storageKey, validate]
  )
  const subscribe = useCallback((onStoreChange: () => void) => {
    window.addEventListener(SESSION_STORAGE_CHANGE_EVENT, onStoreChange)
    window.addEventListener("storage", onStoreChange)

    return () => {
      window.removeEventListener(SESSION_STORAGE_CHANGE_EVENT, onStoreChange)
      window.removeEventListener("storage", onStoreChange)
    }
  }, [])
  const value = useSyncExternalStore(subscribe, getSnapshot, () => initialValue)
  const setValue = useCallback<Dispatch<SetStateAction<T>>>(
    (nextValue) => {
      const currentValue = getSnapshot()
      const value =
        typeof nextValue === "function"
          ? (nextValue as (previousValue: T) => T)(currentValue)
          : nextValue

      window.sessionStorage.setItem(storageKey, JSON.stringify(value))
      window.dispatchEvent(new Event(SESSION_STORAGE_CHANGE_EVENT))
    },
    [getSnapshot, storageKey]
  )

  return [value, setValue] as const
}
