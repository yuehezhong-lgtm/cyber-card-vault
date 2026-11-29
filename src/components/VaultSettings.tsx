import { useSyncExternalStore } from 'react'
import { Languages, Volume2, VolumeX } from 'lucide-react'
import { useLocale } from '../i18n/locale'
import { soundPreferences } from '../audio/cardSound'

export function VaultSettings() {
  const { lang, setLanguage, t } = useLocale()
  const { enabled, volume } = useSyncExternalStore(
    soundPreferences.subscribe,
    soundPreferences.read,
  )
  return (
    <div className="vault-settings">
      <label className="language-control">
        <Languages size={16} aria-hidden="true" />
        <select
          aria-label="界面语言 / Interface language"
          value={lang}
          onChange={(e) => setLanguage(e.target.value === 'en' ? 'en' : 'zh')}
        >
          <option value="zh" lang="zh-CN">
            中文
          </option>
          <option value="en" lang="en">
            English
          </option>
        </select>
      </label>
      <div className="sound-controls" role="group" aria-label={t('音效设置')}>
        <button
          type="button"
          aria-label={t('音效')}
          aria-pressed={enabled}
          title={enabled ? t('静音') : t('开启音效')}
          onClick={() => soundPreferences.change({ enabled: !enabled })}
        >
          {enabled && volume > 0 ? <Volume2 size={17} /> : <VolumeX size={17} />}
        </button>
        <input
          type="range"
          aria-label={t('音效音量')}
          min="0"
          max="100"
          value={Math.round(volume * 100)}
          onChange={(e) => soundPreferences.change({ volume: e.currentTarget.valueAsNumber / 100 })}
        />
      </div>
    </div>
  )
}
