import { useRef, useState } from 'react'
import { X } from 'lucide-react'
import { decodeCollection, encodeCollection, type VaultStore } from '../hooks/useVault'
import { useLocale } from '../i18n/locale'
import { Modal } from './Modal'

export function CollectionTransfer({ store, close }: { store: VaultStore; close: () => void }) {
  const { lang } = useLocale()
  const en = lang === 'en'
  const [mode, setMode] = useState<'export' | 'import'>('export')
  const [input, setInput] = useState('')
  const [review, setReview] = useState<ReturnType<typeof decodeCollection> | null>(null)
  const [message, setMessage] = useState('')
  const code = useRef<HTMLTextAreaElement>(null)
  const backup = encodeCollection(store.vault)
  const title = en ? 'Transfer collection' : '迁移收藏'
  async function copy() {
    try {
      await navigator.clipboard.writeText(backup)
      setMessage(en ? 'Collection code copied.' : '收藏码已复制。')
    } catch {
      code.current?.focus()
      code.current?.select()
      setMessage(
        en
          ? 'The code is selected. Use your device’s Copy command.'
          : '已选中收藏码，请用系统的复制功能。',
      )
    }
  }
  function check() {
    try {
      setReview(decodeCollection(input))
      setMessage('')
    } catch {
      setReview(null)
      setMessage(
        en
          ? 'This code could not be read. Paste the entire collection code.'
          : '无法读取这段收藏码，请粘贴完整内容。',
      )
    }
  }
  return (
    <Modal label={title} className="sheet transfer-sheet" onClose={close}>
      <div className="sheet-head">
        <h2>{title}</h2>
        <button className="icon-button" onClick={close} aria-label={en ? 'Close' : '关闭'}>
          <X size={18} />
        </button>
      </div>
      <div className="transfer-tabs" role="group" aria-label={title}>
        {(['export', 'import'] as const).map((tab) => (
          <button
            key={tab}
            className="subtle-button"
            aria-pressed={tab === mode}
            onClick={() => {
              setMode(tab)
              setReview(null)
              setMessage('')
            }}
          >
            {tab === 'export' ? (en ? 'Export' : '导出') : en ? 'Import' : '导入'}
          </button>
        ))}
      </div>
      <p>
        {mode === 'export'
          ? en
            ? 'Copy this code to your other device to bring your display slots, tiers and actual fees with you.'
            : '把收藏码复制到另一台设备，即可带走展位、会员档位和实付月费。'
          : en
            ? 'Paste the collection code from your other device.'
            : '粘贴另一台设备导出的收藏码。'}
      </p>
      <textarea
        ref={code}
        aria-label={en ? 'Collection code' : '收藏码'}
        readOnly={mode === 'export'}
        spellCheck={false}
        autoCapitalize="off"
        value={mode === 'export' ? backup : input}
        maxLength={200000}
        onChange={(e) => {
          setInput(e.target.value)
          setReview(null)
          setMessage('')
        }}
      />
      {review && (
        <p role="status">
          {en
            ? 'Importing will replace the collection on this device.'
            : '导入后会替换这台设备上的收藏。'}{' '}
          {en ? 'Unlocked cards' : '已点亮'} ·{' '}
          {Object.values(review.selections).filter((item) => item.lit).length}
          {' / '}
          {en ? 'Display slots used' : '已占展位'} · {review.slots.filter(Boolean).length}
        </p>
      )}
      <div className="profile-actions">
        {mode === 'export' ? (
          <button className="gold-button" onClick={copy}>
            {en ? 'Copy collection code' : '复制收藏码'}
          </button>
        ) : review ? (
          <button
            className="gold-button"
            onClick={() => {
              store.restoreCollection(review)
              close()
            }}
          >
            {en ? 'Confirm replacement' : '确认替换并导入'}
          </button>
        ) : (
          <button className="gold-button" disabled={!input.trim()} onClick={check}>
            {en ? 'Preview import' : '预览导入'}
          </button>
        )}
      </div>
      {message && <p role="status">{message}</p>}
    </Modal>
  )
}
