import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import timezone from 'dayjs/plugin/timezone'
import relativeTime from 'dayjs/plugin/relativeTime'
import ar from 'dayjs/locale/ar'

dayjs.extend(utc)
dayjs.extend(timezone)
dayjs.extend(relativeTime)

function setDayjsLocale(lang: string) {
  dayjs.locale(lang === 'ar' ? 'ar' : 'en')
}

export function useTimezone() {
  const EGYPT_TZ = 'Africa/Cairo'

  function getUserTimezone(): string {
    return Intl.DateTimeFormat().resolvedOptions().timeZone
  }

  function formatInTimezone(utcIso: string, tz: string, format: string = 'MMM D, YYYY • h:mm A'): string {
    return dayjs.utc(utcIso).tz(tz).format(format)
  }

  function formatUserTime(utcIso: string, format?: string): string {
    return formatInTimezone(utcIso, getUserTimezone(), format)
  }

  function formatEgyptTime(utcIso: string, format?: string): string {
    return formatInTimezone(utcIso, EGYPT_TZ, format)
  }

  function getUserOffset(): string {
    const tz = getUserTimezone()
    const offset = dayjs().tz(tz).utcOffset()
    const hours = Math.floor(Math.abs(offset) / 60)
    const mins = Math.abs(offset) % 60
    const sign = offset >= 0 ? '+' : '-'
    return `UTC${sign}${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`
  }

  function getEgyptOffset(): string {
    const offset = dayjs().tz(EGYPT_TZ).utcOffset()
    const hours = Math.floor(Math.abs(offset) / 60)
    const mins = Math.abs(offset) % 60
    const sign = offset >= 0 ? '+' : '-'
    return `UTC${sign}${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`
  }

  function getCountdown(utcIso: string): string {
    const target = dayjs.utc(utcIso)
    const now = dayjs.utc()
    const diff = target.diff(now)
    if (diff <= 0) return ''
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    if (days > 0) return `${days}d ${hours}h ${minutes}m`
    return `${hours}h ${minutes}m`
  }

  function getCountdownParts(utcIso: string): { days: number; hours: number; minutes: number; seconds: number; expired: boolean } {
    const target = dayjs.utc(utcIso)
    const now = dayjs.utc()
    const diff = target.diff(now)
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true }
    const totalSeconds = Math.floor(diff / 1000)
    return {
      days: Math.floor(totalSeconds / 86400),
      hours: Math.floor((totalSeconds % 86400) / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60,
      expired: false
    }
  }

  function isToday(utcIso: string): boolean {
    const today = dayjs.utc().format('YYYY-MM-DD')
    return dayjs.utc(utcIso).format('YYYY-MM-DD') === today
  }

  function formatDate(utcIso: string, format: string = 'MMM D, YYYY'): string {
    return dayjs.utc(utcIso).format(format)
  }

  return {
    getUserTimezone,
    formatInTimezone,
    formatUserTime,
    formatEgyptTime,
    getUserOffset,
    getEgyptOffset,
    getCountdown,
    getCountdownParts,
    isToday,
    formatDate,
    EGYPT_TZ,
    setDayjsLocale
  }
}