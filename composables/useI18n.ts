import en from '~/locales/en.json'
import ar from '~/locales/ar.json'

const messages: Record<string, Record<string, any>> = { en, ar }

type LocaleDir = 'ltr' | 'rtl'

function getNestedValue(obj: Record<string, any>, path: string): string | undefined {
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj as any) as string | undefined
}

export function useI18n() {
  const locale = useState<string>('wc_locale', () => 'en')
  const dir = computed<LocaleDir>(() => locale.value === 'ar' ? 'rtl' : 'ltr')

  function setLocale(lang: string) {
    locale.value = lang
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('wc_locale', lang)
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    }
  }

  function initLocale() {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('wc_locale') : null
    if (saved && (saved === 'en' || saved === 'ar')) {
      setLocale(saved)
      return
    }
    const browserLang = typeof navigator !== 'undefined' ? navigator.language : 'en'
    if (browserLang.startsWith('ar')) {
      setLocale('ar')
    } else {
      setLocale('en')
    }
  }

  function t(key: string, params?: Record<string, string | number>): string {
    const msg = getNestedValue(messages[locale.value], key) || getNestedValue(messages['en'], key) || key
    if (!params) return msg
    return msg.replace(/\{(\w+)\}/g, (_, k) => String(params[k] ?? `{${k}}`))
  }

  function switchLanguage() {
    setLocale(locale.value === 'en' ? 'ar' : 'en')
  }

  function getLocalizedTeamName(name: string | { en: string; ar: string } | undefined): string {
    if (!name) return ''
    if (typeof name === 'string') return name
    return name[locale.value] || name.en || ''
  }

  function getLocalizedStadiumName(stadium: { name?: string | { en: string; ar: string }; city?: string | { en: string; ar: string }; country?: string | { en: string; ar: string } }): { name: string; city: string; country: string } {
    return {
      name: getLocalizedTeamName(stadium.name as any) || '',
      city: getLocalizedTeamName(stadium.city as any) || '',
      country: getLocalizedTeamName(stadium.country as any) || '',
    }
  }

  return {
    locale,
    dir,
    setLocale,
    initLocale,
    t,
    switchLanguage,
    isRtl: computed(() => locale.value === 'ar'),
    isEn: computed(() => locale.value === 'en'),
    getLocalizedTeamName,
    getLocalizedStadiumName
  }
}