import { useRef, useState, type CSSProperties } from 'react'
import {
  ArrowLeft,
  ChevronDown,
  Expand,
  FlipHorizontal2,
  Hand,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import { useGyroscope } from '../hooks/useGyroscope'
import type { VaultStore } from '../hooks/useVault'
import type { CardDefinition } from '../types/card'
import { money, monthlyBill } from '../types/card'
import { CardStage, MaterialTag } from './CardDisplay'
import { AttributeControls } from './AttributeControls'
import { MonthlyPriceEditor } from './MonthlyPriceEditor'
import { TierCommitStrip } from './TierCommitStrip'
import { englishMembership, membershipName } from '../data/identity'
import { Modal } from './Modal'
import { CurrencyToggle } from './VaultChrome'
import { useLocale } from '../i18n/locale'
import { playFlip } from '../audio/cardSound'
import { VaultSettings } from './VaultSettings'
import { returnLabel, type Origin } from '../hooks/useVaultNavigation'

type Props = {
  card: CardDefinition
  store: VaultStore
  back: () => void
  changeTier: (id: string) => void
}
export function CardIntro({
  card,
  store,
  origin,
  back,
  inspect,
  activate,
  deactivate,
  changeTier,
}: Props & { origin: Origin; inspect: () => void; activate: () => void; deactivate: () => void }) {
  const { t, lang } = useLocale()
  const tier = store.tierOf(card)
  const lit = store.vault.selections[card.id].lit
  const [pending, setPending] = useState<string>()
  const [removing, setRemoving] = useState(false)
  const activateButton = useRef<HTMLButtonElement>(null)
  const displayCurrency = store.vault.currency
  const fee = store.feeOf(card, tier)
  const plans = store.billedTiersOf(card, tier)
  const actuals = store.vault.selections[card.id].monthlyPrices
  return (
    <main className="shell intro-page" tabIndex={-1}>
      <button className="back-link" onClick={back}>
        <ArrowLeft size={15} />
        {t(returnLabel[origin])}
      </button>
      <div
        className="profile"
        data-ownership={lit ? 'owned' : 'locked'}
        style={
          { '--profile-color': tier.opticalTint ?? card.opticalTint ?? card.theme } as CSSProperties
        }
      >
        <CardStage
          card={card}
          store={store}
          label={t(lit ? '点击 {card} 卡面进入赏卡' : '前往确认点亮 {card}', {
            card: t(card.name),
          })}
          action={lit ? inspect : () => activateButton.current?.focus()}
        />
        <section className="profile-info" aria-label={t('卡片介绍')}>
          <div className="profile-issuer">
            <span className="profile-state">
              <i aria-hidden="true" />
              {t(lit ? '已点亮' : '待点亮')}
            </span>
            {t(card.issuer)}{' '}
            {card.category && (
              <>
                <i /> {t(card.category)}
              </>
            )}
          </div>
          <h1>{t(card.name)}</h1>
          <p className="identity">
            {lang === 'en' ? (
              <>
                <strong>
                  {!lit
                    ? t('正在使用 {card}？', { card: t(card.name) })
                    : englishMembership(card, tier)}
                </strong>
                {!lit ? ' Unlock the card to add it to your collection.' : ''}
              </>
            ) : !lit ? (
              <>
                正在使用 <strong>{card.name}</strong>？确认点亮，将它加入你的收藏
              </>
            ) : tier.kind === 'inactive' ? (
              <>
                你尚未订阅 <strong>{card.name}</strong>
              </>
            ) : tier.kind === 'role' ? (
              <>
                你是 {card.name} 的<strong>{tier.name}</strong>
              </>
            ) : tier.kind === 'honor' ? (
              <>
                你是尊贵的
                <strong>
                  {card.name}
                  {tier.name}
                </strong>
              </>
            ) : tier.kind === 'growth' ? (
              <>
                你是尊贵的
                <strong>
                  {card.name}
                  {tier.name}
                  {tier.name.includes('会员') ? '' : '会员'}
                </strong>
              </>
            ) : tier.monthlyUSD === 0 ? (
              <>
                你是 {card.name} 的<strong>免费用户</strong>
              </>
            ) : (
              <>
                你是尊贵的
                <strong>
                  {/^[A-Za-z]/.test(card.name) ? ' ' : ''}
                  {membershipName(card, tier)}
                </strong>
              </>
            )}
            {lang === 'zh' ? '。' : ''}
          </p>
          {tier.benefit && <p className="tier-benefit">{t(tier.benefit)}</p>}
          <dl className="profile-details">
            <div>
              <dt>
                <label htmlFor="profile-tier">{t(card.tierLabel ?? '会员档位')}</label>
              </dt>
              <dd>
                {lit && card.tiers.length > 1 ? (
                  <span className="select-wrap">
                    <select
                      id="profile-tier"
                      value={pending ?? tier.id}
                      onChange={(e) =>
                        setPending(e.target.value === tier.id ? undefined : e.target.value)
                      }
                    >
                      {card.tiers.map((option) => (
                        <option key={option.id} value={option.id}>
                          {t(option.name)}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={13} />
                  </span>
                ) : (
                  t(tier.name)
                )}
              </dd>
            </div>
            {lit && card.levels && (
              <div>
                <dt>
                  <label htmlFor="profile-level">{t('账号等级')}</label>
                </dt>
                <dd>
                  <span className="select-wrap">
                    <select
                      id="profile-level"
                      value={store.vault.selections[card.id].level}
                      onChange={(e) => store.update(card.id, { level: Number(e.target.value) })}
                    >
                      {card.levels.options.map((level) => (
                        <option key={level} value={level}>
                          Lv.{level}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={13} />
                  </span>
                </dd>
              </div>
            )}
            <div>
              <dt>{t('卡面材质')}</dt>
              <dd>
                <MaterialTag tier={tier} />
              </dd>
            </div>
            <div>
              <dt>
                {t(
                  plans.length > 1
                    ? '本卡合计月费'
                    : actuals?.[plans[0].id] !== undefined
                      ? '实付月费'
                      : '当前月费',
                )}
              </dt>
              <dd className="mono">
                {fee !== null &&
                  ((tier.billingCurrency === 'CNY' && displayCurrency === 'USD') ||
                    tier.billingCurrency === 'JPY') && (
                    <small className="native-price">
                      {money(fee, tier.billingCurrency ?? 'USD', true)} ≈{' '}
                    </small>
                  )}
                {t(money(fee, displayCurrency, true))} {fee !== null && <small>{t('/ 月')}</small>}
              </dd>
            </div>
          </dl>
          {lit && (
            <TierCommitStrip
              card={card}
              store={store}
              pending={pending}
              cancel={() => setPending(undefined)}
              confirm={(id) => {
                setPending(undefined)
                changeTier(id)
              }}
            />
          )}
          {lit && <AttributeControls card={card} tier={tier} store={store} />}
          {lit &&
            plans
              .filter((plan) => (plan.billing || card.billing) && plan.monthlyUSD !== 0)
              .map((plan) => (
                <MonthlyPriceEditor
                  key={card.id + '/' + plan.id}
                  card={card}
                  tier={plan}
                  store={store}
                  showPlan={plans.length > 1}
                />
              ))}
          {lit ? (
            <div className="profile-actions">
              <button className="gold-button" onClick={inspect}>
                <Expand size={16} />
                {t('进入赏卡')}
              </button>
              <button type="button" className="plain-button" onClick={() => setRemoving(true)}>
                {t('停止使用')}
              </button>
            </div>
          ) : (
            <button ref={activateButton} className="gold-button" onClick={activate}>
              {t('确认点亮')}
            </button>
          )}
        </section>
      </div>
      {removing && (
        <Modal
          label={t('停止使用卡片')}
          className="sheet stop-card"
          onClose={() => setRemoving(false)}
        >
          <h2>{t('停止使用 {card}？', { card: t(card.name) })}</h2>
          <p>{t('这张卡将移出点亮列表和展位，月费随之扣除。你的卡面属性与实付记录会保留。')}</p>
          <div className="profile-actions">
            <button className="subtle-button" autoFocus onClick={() => setRemoving(false)}>
              {t('保留卡片')}
            </button>
            <button
              className="gold-button"
              onClick={() => {
                setRemoving(false)
                deactivate()
              }}
            >
              {t('确认停止使用')}
            </button>
          </div>
        </Modal>
      )}
    </main>
  )
}
export function Inspector({
  card,
  store,
  back,
  changeTier,
  fromCabinet,
}: Props & { fromCabinet: boolean }) {
  const { t } = useLocale()
  const [flipped, setFlipped] = useState(false)
  const touch = window.matchMedia('(pointer: coarse)').matches
  const [pending, setPending] = useState<string>()
  const gyro = useGyroscope(),
    tier = store.tierOf(card)
  const verified = store.vault.selections[card.id].verified
  const bill = monthlyBill(
    store.billedTiersOf(card, tier)[0],
    store.feeOf(card, tier),
    store.vault.currency,
  )
  const flip = () => {
    playFlip(tier, flipped)
    setFlipped(!flipped)
  }
  return (
    <main className="reader" tabIndex={-1}>
      <header className="reader-header">
        <button className="back-link" onClick={back}>
          <ArrowLeft size={16} />
          {t(fromCabinet ? '返回展柜' : '返回介绍')}
        </button>
        <h1>
          {t(card.name)}
          <span>/</span>
          {t('赏卡')}
        </h1>
        <div className="reader-tools">
          <VaultSettings />
          <button
            className="subtle-button gyro-btn"
            onClick={gyro.toggle}
            disabled={gyro.pending}
            aria-pressed={gyro.active}
          >
            <Smartphone size={16} />
            {t(gyro.pending ? '等待授权' : gyro.active ? '关闭陀螺仪' : '开启陀螺仪')}
          </button>
        </div>
      </header>
      <div className="reader-body">
        <div className="reader-stage-wrap">
          <CardStage
            card={card}
            store={store}
            inspect
            flipped={flipped}
            sensor={gyro.active ? gyro.tilt : undefined}
            action={flip}
            label={t(flipped ? '点击卡面翻回正面' : '点击卡面翻看月费')}
          />
          <div className="side-flag">
            <i />
            {flipped ? t('背面 · 会员月费') : t('正面 · {tier}', { tier: t(tier.name) })}
          </div>
        </div>
        <section className="inspection-panel" aria-label={t('赏卡设置')}>
          <div className="inspection-upper">
            <div className="control-title">
              <h2>{t(card.name)}</h2>
              <MaterialTag tier={tier} />
            </div>
            <button className="flip-button" onClick={flip} aria-pressed={flipped}>
              <FlipHorizontal2 size={17} />
              {t(flipped ? '翻回正面' : '翻面看月费')}
            </button>
          </div>
          <div className="controls-row">
            <div className="tier-group">
              <span className="input-label">{t(card.tierLabel ?? '会员档位')}</span>
              <div
                className="tier-options"
                role="group"
                aria-label={t('选择{field}', { field: t(card.tierLabel ?? '会员档位') })}
              >
                {card.tiers.map((option) => (
                  <button
                    key={option.id}
                    aria-pressed={(pending ?? tier.id) === option.id}
                    onClick={() => setPending(tier.id === option.id ? undefined : option.id)}
                  >
                    {t(option.name)}
                  </button>
                ))}
              </div>
            </div>
            {card.levels && (
              <div className="tier-group">
                <span className="input-label">{t('账号等级')}</span>
                <div
                  className="tier-options level-options"
                  role="group"
                  aria-label={t('选择账号等级')}
                >
                  {card.levels.options.map((level) => (
                    <button
                      key={level}
                      aria-pressed={store.vault.selections[card.id].level === level}
                      onClick={() => store.update(card.id, { level })}
                    >
                      Lv.{level}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <button
              className="seal-control"
              role="switch"
              aria-checked={verified}
              aria-label={t('已核验防伪钢印')}
              onClick={() => store.update(card.id, { verified: !verified })}
            >
              <ShieldCheck size={15} />
              <span>{t('核验钢印')}</span>
              <i>
                <b />
              </i>
            </button>
            <div className="reader-fee">
              <span>
                {store.pendingFees
                  ? t('已知月费（{count} 张待填）', { count: store.pendingFees })
                  : t('已点亮卡片月费')}{' '}
                <b>{money(store.total, store.vault.currency)}</b>
              </span>
              <CurrencyToggle store={store} />
            </div>
          </div>
          <TierCommitStrip
            card={card}
            store={store}
            pending={pending}
            cancel={() => setPending(undefined)}
            confirm={(id) => {
              setPending(undefined)
              changeTier(id)
            }}
          />
          <AttributeControls card={card} tier={tier} store={store} />
          <p className="gesture-hint" role="status">
            <Hand size={14} />
            {(gyro.message && t(gyro.message)) ||
              (gyro.active
                ? t('轻轻转动设备可观察折射；轻点卡面可翻面。')
                : touch
                  ? t('按住卡面拖动可改变光线，轻点翻面。向右上角拖动可查看侧光暗字。')
                  : !flipped
                    ? t('鼠标移到右上角打侧光，或聚焦卡面后按住 L。') +
                      ' ' +
                      t(card.discoveryHint ?? '')
                    : t('移动鼠标或拖动卡面改变光线，轻点即可翻面。'))}
          </p>
          <span className="sr-only" aria-live="polite">
            {flipped
              ? t('{tier} 背面，月费 {amount}，折合 {other}', {
                  tier: t(tier.name),
                  amount: t(bill.amount),
                  other: t(bill.converted),
                })
              : t('正面 · {tier}', { tier: t(tier.name) })}
          </span>
        </section>
      </div>
    </main>
  )
}
