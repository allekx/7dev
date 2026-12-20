const PIN_DIGITS = [1, 5, 2, 1] as const

export function matchesFinalSurprisePin(raw: string): boolean {
  if (raw.length !== 4 || !/^\d{4}$/.test(raw)) return false
  return raw.split('').every((ch, i) => Number(ch) === PIN_DIGITS[i])
}