export function areDeeplyEqual(first: unknown, second: unknown): boolean {
  if (Object.is(first, second)) return true

  if (
    !first ||
    !second ||
    typeof first !== "object" ||
    typeof second !== "object"
  ) {
    return false
  }

  if (Array.isArray(first) || Array.isArray(second)) {
    if (!Array.isArray(first) || !Array.isArray(second)) return false
    if (first.length !== second.length) return false

    return first.every((value, index) => areDeeplyEqual(value, second[index]))
  }

  const firstRecord = first as Record<string, unknown>
  const secondRecord = second as Record<string, unknown>
  const firstKeys = Object.keys(firstRecord)
  const secondKeys = Object.keys(secondRecord)

  return (
    firstKeys.length === secondKeys.length &&
    firstKeys.every(
      (key) =>
        Object.hasOwn(secondRecord, key) &&
        areDeeplyEqual(firstRecord[key], secondRecord[key])
    )
  )
}
