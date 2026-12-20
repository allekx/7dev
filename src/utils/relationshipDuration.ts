export interface DurationParts {
  years: number
  months: number
  days: number
  hours: number
  minutes: number
  seconds: number
}

/** Início da amizade — setembro de 2024 (1º dia do mês). */
export const FRIENDSHIP_START = new Date(2024, 8, 1, 0, 0, 0, 0)

/** Início do namoro — 7 de dezembro de 2025, por volta das 17h. */
export const DATING_START = new Date(2025, 11, 7, 17, 0, 0, 0)

export function durationBetween(start: Date, end: Date): DurationParts {
  let years = end.getFullYear() - start.getFullYear()
  let months = end.getMonth() - start.getMonth()
  let days = end.getDate() - start.getDate()
  let hours = end.getHours() - start.getHours()
  let minutes = end.getMinutes() - start.getMinutes()
  let seconds = end.getSeconds() - start.getSeconds()

  if (seconds < 0) {
    seconds += 60
    minutes -= 1
  }
  if (minutes < 0) {
    minutes += 60
    hours -= 1
  }
  if (hours < 0) {
    hours += 24
    days -= 1
  }
  if (days < 0) {
    const daysInPrevMonth = new Date(end.getFullYear(), end.getMonth(), 0).getDate()
    days += daysInPrevMonth
    months -= 1
  }
  if (months < 0) {
    months += 12
    years -= 1
  }

  return { years, months, days, hours, minutes, seconds }
}