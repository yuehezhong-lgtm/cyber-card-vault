import { interfaceEnglish } from './interface.en'
import { legacy1English } from './legacy1.en'
import { legacy2English } from './legacy2.en'
import { legacy3English } from './legacy3.en'
import { workLifeEnglish } from './workLife.en'
import { deskEnglish } from './desk.en'
import { hobbyDevEnglish } from './hobbyDev.en'

export type Language = 'zh' | 'en'
type Values = Readonly<Record<string, string | number>>
const english: Record<string, string> = {
  ...legacy1English,
  ...legacy2English,
  ...legacy3English,
  ...workLifeEnglish,
  ...deskEnglish,
  ...hobbyDevEnglish,
  ...interfaceEnglish,
}
export const englishText = (source: string) =>
  Object.hasOwn(english, source) ? english[source] : source
export function translate(language: Language, source: string, values?: Values) {
  const text = language === 'en' ? englishText(source) : source
  return values
    ? text.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match))
    : text
}
export type Translator = (source: string, values?: Values) => string
