import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { translate, type Language, type Translator } from './messages'

const key = 'cyber-card-vault:language'
function initialLanguage(): Language {
  try {
    const choice = localStorage.getItem(key)
    if (choice === 'en' || choice === 'zh') return choice
    if (localStorage.getItem('cyber-card-vault:v2') || localStorage.getItem('cyber-card-vault:v1'))
      return 'zh'
  } catch {
    /* The language switch also works in private browsing. */
  }
  return navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en'
}
const Locale = createContext<{
  lang: Language
  setLanguage: (value: Language) => void
  t: Translator
}>({
  lang: 'zh',
  setLanguage: () => {},
  t: (source, values) => translate('zh', source, values),
})
export function LocaleProvider({ children }: { children: ReactNode }) {
  const [lang, setLanguage] = useState<Language>(initialLanguage)
  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    document.title = lang === 'zh' ? '赛博卡片收藏柜 · Cyber Card Vault' : 'Cyber Card Vault'
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        lang === 'zh'
          ? '私人会员卡收藏柜，实时检视金属与水晶卡面。'
          : 'Collect your membership cards, tilt each finish in the light and see your monthly subscriptions.',
      )
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      const manifest =
        document.querySelector<HTMLLinkElement>('link[rel="manifest"]') ??
        document.createElement('link')
      manifest.rel = 'manifest'
      manifest.href = lang === 'zh' ? './manifest.webmanifest' : './manifest.en.webmanifest'
      if (!manifest.isConnected) document.head.appendChild(manifest)
    }
    try {
      localStorage.setItem(key, lang)
    } catch {
      /* Keep the in-memory choice. */
    }
  }, [lang])
  const value = useMemo(
    () => ({
      lang,
      setLanguage,
      t: (source: string, values?: Readonly<Record<string, string | number>>) =>
        translate(lang, source, values),
    }),
    [lang],
  )
  return <Locale.Provider value={value}>{children}</Locale.Provider>
}
export const useLocale = () => useContext(Locale)
