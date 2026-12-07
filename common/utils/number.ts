const persianDigits = /[\u06F0-\u06F9]/g
const arabicDigits = /[\u0660-\u0669]/g

export function normalizeDigits(value: string): string {
  return value
    .replace(persianDigits, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(arabicDigits, (d) => String(d.charCodeAt(0) - 0x0660))
}
