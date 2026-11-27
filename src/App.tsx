import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { ArrowCounterClockwise, ArrowDown, CalendarBlank, Check, Gauge, Lightning, ShieldCheck, Timer, Wrench, X } from '@phosphor-icons/react'
import { detectLang, useDict, type Lang } from './i18n.ts'

type TrimId = 'g450d' | 'g500' | 'amg63'
type ColorId = 'black' | 'silver' | 'graphite'

const TRIM_DATA: Record<TrimId, { price: number; hp: number; accel: number; top: number }> = {
  g450d: { price: 118500, hp: 367, accel: 5.8, top: 210 },
  g500: { price: 139900, hp: 449, accel: 5.4, top: 210 },
  amg63: { price: 189500, hp: 585, accel: 4.3, top: 240 },
}

const COLOR_DATA: Record<ColorId, { body: string; dark: string; light: string; swatch: string }> = {
  black: { body: '#1c1f24', dark: '#0b0c0e', light: '#3a3f47', swatch: '#1c1f24' },
  silver: { body: '#c3c8cf', dark: '#8f959e', light: '#e8ebef', swatch: '#c3c8cf' },
  graphite: { body: '#4a5058', dark: '#2c3036', light: '#767e89', swatch: '#4a5058' },
}

const TRIM_IDS: TrimId[] = ['g450d', 'g500', 'amg63']
const COLOR_IDS: ColorId[] = ['black', 'silver', 'graphite']

type StageId = 'chassis' | 'body' | 'wheels' | 'lights' | 'grille' | 'roofrack'
const STAGES: { id: StageId; at: number }[] = [
  { id: 'chassis', at: 0 },
  { id: 'body', at: 0.18 },
  { id: 'wheels', at: 0.36 },
  { id: 'lights', at: 0.54 },
  { id: 'grille', at: 0.72 },
  { id: 'roofrack', at: 0.88 },
]

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v))
}

function partOpacity(progress: number, at: number): number {
  return clamp01((progress - at) / 0.12)
}

function loadStored<T extends string>(key: string, fallback: T, valid: T[]): T {
  try {
    const v = localStorage.getItem(key)
    if (v && (valid as string[]).includes(v)) return v as T
  } catch {
    // ignore
  }
  return fallback
}

function GWagon({ color, progress }: { color: ColorId; progress: number }) {
  const c = COLOR_DATA[color]
  const o = (id: StageId) => partOpacity(progress, STAGES.find((s) => s.id === id)?.at ?? 0)
  const shift = (id: StageId) => (1 - o(id)) * 20
  const silverBody = color === 'silver'
  const stroke = silverBody ? '#5b616a' : '#000000'
  return (
    <svg viewBox="0 0 920 380" role="img" aria-hidden="true" className="h-auto w-full">
      <defs>
        <radialGradient id="gw-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f97316" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="gw-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f97316" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#f97316" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <ellipse cx="460" cy="330" rx="400" ry="34" fill="url(#gw-glow)" />
      <ellipse cx="460" cy="332" rx="380" ry="16" fill="#1a1d22" stroke="#f97316" strokeOpacity="0.7" strokeWidth="2" />
      <rect x="100" y="330" width="720" height="4" rx="2" fill="url(#gw-floor)" />
      {/* chassis */}
      <g opacity={o('chassis')} transform={`translate(0 ${shift('chassis')})`}>
        <rect x="150" y="252" width="600" height="14" rx="4" fill="#3f444c" stroke="#6b7280" strokeWidth="1.5" />
        <rect x="200" y="266" width="90" height="10" rx="3" fill="#2b2f36" />
        <rect x="600" y="266" width="90" height="10" rx="3" fill="#2b2f36" />
        <line x1="260" y1="266" x2="260" y2="288" stroke="#6b7280" strokeWidth="5" />
        <line x1="650" y1="266" x2="650" y2="288" stroke="#6b7280" strokeWidth="5" />
      </g>
      {/* body */}
      <g opacity={o('body')} transform={`translate(0 ${shift('body')})`}>
        <path d="M118 262 L118 138 L236 82 L596 82 L640 132 L706 152 L802 152 L802 262 Z" fill={c.body} stroke={stroke} strokeWidth="2.5" />
        <path d="M118 210 L802 210 L802 262 L118 262 Z" fill={c.dark} opacity="0.55" />
        <path d="M246 96 L360 96 L360 138 L210 138 Z" fill="#0e1622" stroke={stroke} strokeWidth="2" />
        <path d="M378 96 L580 96 L580 138 L378 138 Z" fill="#0e1622" stroke={stroke} strokeWidth="2" />
        <path d="M596 96 L628 138 L580 138 L580 96 Z" fill="#101a28" stroke={stroke} strokeWidth="2" />
        <line x1="368" y1="96" x2="368" y2="210" stroke={stroke} strokeWidth="2" />
        <line x1="588" y1="96" x2="588" y2="210" stroke={stroke} strokeWidth="2" />
        <rect x="150" y="176" width="44" height="8" rx="4" fill={c.light} />
        <rect x="640" y="176" width="44" height="8" rx="4" fill={c.light} />
        <rect x="700" y="152" width="102" height="10" rx="3" fill={c.light} opacity="0.7" />
        <rect x="118" y="152" width="14" height="110" rx="4" fill={c.dark} />
      </g>
      {/* wheels */}
      <g opacity={o('wheels')} transform={`translate(0 ${shift('wheels')})`}>
        <circle cx="258" cy="282" r="50" fill="#0b0c0e" stroke="#6b7280" strokeWidth="4" />
        <circle cx="258" cy="282" r="26" fill="#2b2f36" stroke="#9ca3af" strokeWidth="2" />
        <circle cx="258" cy="282" r="8" fill="#f97316" />
        <circle cx="652" cy="282" r="50" fill="#0b0c0e" stroke="#6b7280" strokeWidth="4" />
        <circle cx="652" cy="282" r="26" fill="#2b2f36" stroke="#9ca3af" strokeWidth="2" />
        <circle cx="652" cy="282" r="8" fill="#f97316" />
        <circle cx="132" cy="182" r="38" fill="#0b0c0e" stroke="#6b7280" strokeWidth="4" />
        <circle cx="132" cy="182" r="20" fill="#2b2f36" stroke="#9ca3af" strokeWidth="2" />
        <circle cx="132" cy="182" r="6" fill="#f97316" />
      </g>
      {/* lights */}
      <g opacity={o('lights')}>
        <circle cx="772" cy="182" r="16" fill="#fef3c7" stroke="#f59e0b" strokeWidth="3" />
        <circle cx="772" cy="182" r="26" fill="#f59e0b" opacity="0.25" />
        <circle cx="728" cy="182" r="10" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
        <rect x="118" y="168" width="10" height="26" rx="3" fill="#ef4444" />
        <rect x="700" y="222" width="102" height="6" rx="3" fill="#f59e0b" opacity="0.8" />
      </g>
      {/* grille */}
      <g opacity={o('grille')} transform={`translate(0 ${shift('grille')})`}>
        <rect x="786" y="158" width="16" height="86" rx="3" fill="#111827" stroke="#9ca3af" strokeWidth="1.5" />
        <line x1="794" y1="162" x2="794" y2="240" stroke="#9ca3af" strokeWidth="2" />
        <rect x="700" y="244" width="102" height="16" rx="4" fill="#2b2f36" stroke="#6b7280" strokeWidth="1.5" />
        <circle cx="751" cy="252" r="5" fill="#f97316" />
      </g>
      {/* roof rack */}
      <g opacity={o('roofrack')} transform={`translate(0 ${shift('roofrack')})`}>
        <rect x="252" y="66" width="330" height="10" rx="5" fill="#2b2f36" stroke="#9ca3af" strokeWidth="1.5" />
        <line x1="270" y1="76" x2="270" y2="84" stroke="#9ca3af" strokeWidth="3" />
        <line x1="420" y1="76" x2="420" y2="84" stroke="#9ca3af" strokeWidth="3" />
        <line x1="564" y1="76" x2="564" y2="84" stroke="#9ca3af" strokeWidth="3" />
      </g>
    </svg>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => detectLang())
  const { t } = useDict(lang)
  const [color, setColor] = useState<ColorId>(() => loadStored('gwagon-showroom-color', 'black', COLOR_IDS))
  const [trim, setTrim] = useState<TrimId>(() => loadStored('gwagon-showroom-trim', 'g500', TRIM_IDS))
  const [progress, setProgress] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)
  const buildRef = useRef<HTMLElement | null>(null)
  const specsRef = useRef<HTMLElement | null>(null)
  const [specsInView, setSpecsInView] = useState(false)
  const [shownHp, setShownHp] = useState(0)
  const [shownAccel, setShownAccel] = useState(0)
  const [shownTop, setShownTop] = useState(0)
  const [shownPrice, setShownPrice] = useState(0)
  const [modalOpen, setModalOpen] = useState(false)
  const [formName, setFormName] = useState('')
  const [formContact, setFormContact] = useState('')
  const [formDate, setFormDate] = useState('')
  const [errors, setErrors] = useState<{ name?: string; contact?: string; date?: string }>({})
  const [confirmation, setConfirmation] = useState<{ ref: string; name: string; trim: string; date: string } | null>(null)

  const data = TRIM_DATA[trim]
  const fmt = useMemo(
    () => new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US'),
    [lang],
  )

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem('gwagon-showroom-lang', lang)
    } catch {
      // ignore
    }
  }, [lang])

  useEffect(() => {
    try {
      localStorage.setItem('gwagon-showroom-color', color)
    } catch {
      // ignore
    }
  }, [color])

  useEffect(() => {
    try {
      localStorage.setItem('gwagon-showroom-trim', trim)
    } catch {
      // ignore
    }
  }, [trim])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    if (mq.matches) setProgress(1)
  }, [])

  useEffect(() => {
    if (reducedMotion) {
      setProgress(1)
      return
    }
    const update = () => {
      const el = buildRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      const p = total > 0 ? clamp01(-rect.top / total) : 1
      setProgress(p)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [reducedMotion])

  useEffect(() => {
    const el = specsRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setSpecsInView(true)
      },
      { threshold: 0.3 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!specsInView) return
    if (reducedMotion) {
      setShownHp(data.hp)
      setShownAccel(data.accel)
      setShownTop(data.top)
      setShownPrice(data.price)
      return
    }
    let raf = 0
    const start = performance.now()
    const dur = 1200
    const tick = (now: number) => {
      const k = clamp01((now - start) / dur)
      const eased = 1 - Math.pow(1 - k, 3)
      setShownHp(Math.round(data.hp * eased))
      setShownAccel(Math.round(data.accel * eased * 10) / 10)
      setShownTop(Math.round(data.top * eased))
      setShownPrice(Math.round(data.price * eased))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [specsInView, data, reducedMotion])

  const currentStage = STAGES.reduce<StageId>((acc, s) => (progress >= s.at ? s.id : acc), 'chassis')
  const pct = Math.round(progress * 100)

  const replay = () => {
    const el = buildRef.current
    if (!el) return
    window.scrollTo({ top: el.offsetTop, behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  const openReserve = () => {
    setConfirmation(null)
    setErrors({})
    setModalOpen(true)
  }

  const submitReserve = (e: FormEvent) => {
    e.preventDefault()
    const next: { name?: string; contact?: string; date?: string } = {}
    if (formName.trim().length < 2) next.name = t('reserve.errors.nameRequired')
    const contact = formContact.trim()
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)
    const isPhone = /^[+0-9][0-9\s-]{6,}$/.test(contact)
    if (!contact) next.contact = t('reserve.errors.contactRequired')
    else if (!isEmail && !isPhone) next.contact = t('reserve.errors.contactInvalid')
    if (!formDate) next.date = t('reserve.errors.dateRequired')
    else {
      const today = new Date()
      const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
      if (formDate <= todayStr) next.date = t('reserve.errors.datePast')
    }
    setErrors(next)
    if (Object.keys(next).length > 0) return
    const ref = `GW-${Math.floor(100000 + Math.random() * 900000)}`
    setConfirmation({ ref, name: formName.trim(), trim: t(`trims.${trim}.name`), date: formDate })
  }

  const resetForm = () => {
    setConfirmation(null)
    setFormName('')
    setFormContact('')
    setFormDate('')
    setErrors({})
    setModalOpen(false)
  }

  return (
    <div className="min-h-screen bg-[#08090b] text-zinc-100">
      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#08090b]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <a href="#top" className="flex items-baseline gap-2">
            <span className="text-xl font-black tracking-[0.2em] text-white">{t('header.brand')}</span>
            <span className="text-xs font-semibold uppercase tracking-widest text-orange-500">{t('header.brandSub')}</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-semibold text-zinc-300 md:flex">
            <a className="hover:text-orange-400" href="#build">{t('header.navBuild')}</a>
            <a className="hover:text-orange-400" href="#specs">{t('header.navSpecs')}</a>
            <a className="hover:text-orange-400" href="#trims">{t('header.navTrims')}</a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="rounded-full border border-zinc-700 px-3 py-1.5 text-sm font-bold text-zinc-200 hover:border-orange-500 hover:text-orange-400"
            >
              {t('header.langName')}
            </button>
            <button
              type="button"
              onClick={openReserve}
              className="rounded-full bg-orange-500 px-4 py-2 text-sm font-bold text-black hover:bg-orange-400"
            >
              {t('header.navReserve')}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.18),transparent_60%)]" />
          <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-14 md:pt-20">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/50 bg-orange-500/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-orange-400">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              {t('hero.badge')}
            </span>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.3em] text-orange-500">{t('hero.eyebrow')}</p>
            <h1 className="mt-3 font-display text-6xl font-black leading-none text-white md:text-8xl">{t('hero.titleA')}</h1>
            <h2 className="mt-3 max-w-2xl text-2xl font-bold leading-snug text-zinc-200 md:text-4xl">{t('hero.titleB')}</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-zinc-400">{t('hero.subtitle')}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#build" className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-bold text-black hover:bg-orange-400">
                {t('hero.ctaBuild')}
                <ArrowDown size={18} weight="bold" />
              </a>
              <button type="button" onClick={openReserve} className="rounded-full border border-zinc-600 px-5 py-3 text-sm font-bold text-zinc-100 hover:border-orange-500 hover:text-orange-400">
                {t('hero.ctaReserve')}
              </button>
            </div>
            <div className="mt-8">
              <GWagon color={color} progress={1} />
            </div>
            <p className="mt-2 flex items-center justify-center gap-2 text-center text-sm font-semibold text-zinc-500">
              <ArrowDown size={16} />
              {t('hero.scroll')}
            </p>
          </div>
        </section>

        <section id="build" ref={buildRef} className="relative" style={{ height: '420vh' }}>
          <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.12),transparent_65%)]" />
            <div className="relative mx-auto w-full max-w-6xl px-4">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-500">{t('build.eyebrow')}</p>
                  <h2 className="mt-2 font-display text-4xl font-black text-white md:text-5xl">{t('build.title')}</h2>
                  <p className="mt-2 max-w-xl text-zinc-400">{t('build.subtitle')}</p>
                </div>
                <button
                  type="button"
                  onClick={replay}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-600 px-4 py-2 text-sm font-bold text-zinc-100 hover:border-orange-500 hover:text-orange-400"
                >
                  <ArrowCounterClockwise size={18} weight="bold" />
                  {t('build.replay')}
                </button>
              </div>
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs font-bold text-zinc-400">
                  <span>{t('build.progress')}</span>
                  <span className="text-orange-400">{pct}%</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-zinc-800">
                  <div className="h-full rounded-full bg-orange-500 transition-[width] duration-150" style={{ width: `${pct}%` }} />
                </div>
              </div>
              <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_280px] lg:items-center">
                <div>
                  <GWagon color={color} progress={progress} />
                  <p className="mt-1 text-center text-sm font-semibold text-zinc-500">
                    {progress >= 1 ? t('build.complete') : t('build.stages.' + currentStage + '.desc')}
                  </p>
                  <p className="mt-1 text-center text-xs text-zinc-600">{t('build.hint')}</p>
                </div>
                <ol className="space-y-2">
                  {STAGES.map((s) => {
                    const done = progress >= s.at + 0.1 || (s.id === 'roofrack' && progress >= 0.98)
                    const active = currentStage === s.id
                    return (
                      <li
                        key={s.id}
                        className={`flex items-start gap-3 rounded-xl border px-3 py-2.5 ${done ? 'border-orange-500/60 bg-orange-500/10' : active ? 'border-zinc-600 bg-zinc-900' : 'border-zinc-800 bg-zinc-900/40'}`}
                      >
                        <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${done ? 'bg-orange-500 text-black' : 'bg-zinc-800 text-zinc-400'}`}>
                          {done ? <Check size={15} weight="bold" /> : <span className="text-xs font-bold">{STAGES.indexOf(s) + 1}</span>}
                        </span>
                        <span>
                          <span className={`block text-sm font-bold ${done ? 'text-white' : 'text-zinc-300'}`}>{t(`build.stages.${s.id}.name`)}</span>
                          <span className="block text-xs leading-relaxed text-zinc-500">{t(`build.stages.${s.id}.desc`)}</span>
                        </span>
                      </li>
                    )
                  })}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section id="specs" ref={specsRef} className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-500">{t('specs.eyebrow')}</p>
          <h2 className="mt-2 font-display text-4xl font-black text-white md:text-5xl">{t('specs.title')}</h2>
          <p className="mt-3 max-w-2xl text-zinc-400">{t('specs.subtitle')}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
              <Wrench size={26} className="text-orange-500" />
              <p className="mt-3 text-xs font-bold uppercase tracking-widest text-zinc-500">{t('specs.engineLabel')}</p>
              <p className="mt-1 text-lg font-bold text-white">{t(`trims.${trim}.f1`)}</p>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
              <Gauge size={26} className="text-orange-500" />
              <p className="mt-3 text-xs font-bold uppercase tracking-widest text-zinc-500">{t('specs.hpLabel')}</p>
              <p className="mt-1 text-4xl font-black text-white">{fmt.format(shownHp)} <span className="text-base font-bold text-orange-400">{t('specs.hpUnit')}</span></p>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
              <Timer size={26} className="text-orange-500" />
              <p className="mt-3 text-xs font-bold uppercase tracking-widest text-zinc-500">{t('specs.accelLabel')}</p>
              <p className="mt-1 text-4xl font-black text-white">{shownAccel.toFixed(1)} <span className="text-base font-bold text-orange-400">{t('specs.accelUnit')}</span></p>
            </div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
              <Lightning size={26} className="text-orange-500" />
              <p className="mt-3 text-xs font-bold uppercase tracking-widest text-zinc-500">{t('specs.topLabel')}</p>
              <p className="mt-1 text-4xl font-black text-white">{fmt.format(shownTop)} <span className="text-base font-bold text-orange-400">{t('specs.topUnit')}</span></p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-orange-500/40 bg-orange-500/10 px-5 py-4">
            <p className="text-sm font-bold text-zinc-200">{t('specs.priceLabel')}: <span className="text-xl font-black text-orange-400">${fmt.format(shownPrice)}</span></p>
            <p className="text-xs text-zinc-400">{t('specs.note')}</p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-16">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-500">{t('colors.eyebrow')}</p>
          <h2 className="mt-2 font-display text-4xl font-black text-white">{t('colors.title')}</h2>
          <p className="mt-3 text-zinc-400">{t('colors.subtitle')}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {COLOR_IDS.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setColor(id)}
                aria-pressed={color === id}
                className={`flex items-center gap-3 rounded-full border px-4 py-2.5 text-sm font-bold ${color === id ? 'border-orange-500 bg-orange-500/10 text-white' : 'border-zinc-700 text-zinc-300 hover:border-zinc-500'}`}
              >
                <span className="h-6 w-6 rounded-full border border-white/30" style={{ backgroundColor: COLOR_DATA[id].swatch }} />
                {t(`colors.${id}`)}
                {color === id && <span className="text-xs text-orange-400">{t('colors.selected')}</span>}
              </button>
            ))}
          </div>
          <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4">
            <GWagon color={color} progress={1} />
          </div>
        </section>

        <section id="trims" className="mx-auto max-w-6xl px-4 pb-20">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-500">{t('trims.eyebrow')}</p>
          <h2 className="mt-2 font-display text-4xl font-black text-white md:text-5xl">{t('trims.title')}</h2>
          <p className="mt-3 max-w-2xl text-zinc-400">{t('trims.subtitle')}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {TRIM_IDS.map((id) => {
              const d = TRIM_DATA[id]
              const selected = trim === id
              return (
                <article key={id} className={`flex flex-col rounded-2xl border p-5 ${selected ? 'border-orange-500 bg-orange-500/10' : 'border-zinc-800 bg-zinc-900/60'}`}>
                  <h3 className="text-xl font-black text-white">{t(`trims.${id}.name`)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-400">{t(`trims.${id}.tagline`)}</p>
                  <p className="mt-4 text-sm text-zinc-500">{t('trims.priceFrom')}</p>
                  <p className="text-3xl font-black text-orange-400">${fmt.format(d.price)}</p>
                  <ul className="mt-4 flex-1 space-y-2 text-sm text-zinc-300">
                    <li className="flex gap-2"><Check size={18} className="shrink-0 text-orange-500" weight="bold" />{t(`trims.${id}.f1`)}</li>
                    <li className="flex gap-2"><Check size={18} className="shrink-0 text-orange-500" weight="bold" />{t(`trims.${id}.f2`)}</li>
                    <li className="flex gap-2"><Check size={18} className="shrink-0 text-orange-500" weight="bold" />{t(`trims.${id}.f3`)}</li>
                  </ul>
                  <button
                    type="button"
                    onClick={() => setTrim(id)}
                    aria-pressed={selected}
                    className={`mt-5 rounded-full px-4 py-2.5 text-sm font-bold ${selected ? 'bg-orange-500 text-black' : 'border border-zinc-600 text-zinc-100 hover:border-orange-500 hover:text-orange-400'}`}
                  >
                    {selected ? t('trims.selected') : t('trims.select')}
                  </button>
                </article>
              )
            })}
          </div>
          <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 text-center">
            <ShieldCheck size={28} className="mx-auto text-orange-500" />
            <p className="mt-2 text-sm font-semibold text-zinc-300">{t('reserve.demoNote')}</p>
            <button type="button" onClick={openReserve} className="mt-4 rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-black hover:bg-orange-400">
              {t('header.navReserve')}
            </button>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-800 py-8">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <p className="text-sm font-bold text-orange-400">{t('footer.demo')}</p>
          <p className="mt-2 text-xs leading-relaxed text-zinc-500">{t('footer.credit')}</p>
          <p className="mt-1 text-xs text-zinc-600">{t('footer.rights')}</p>
        </div>
      </footer>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-4 sm:items-center" role="dialog" aria-modal="true">
          <div className="w-full max-w-lg rounded-2xl border border-zinc-700 bg-zinc-900 p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="flex items-center gap-2 text-2xl font-black text-white">
                  <CalendarBlank size={24} className="text-orange-500" />
                  {t('reserve.title')}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-zinc-400">{t('reserve.subtitle')}</p>
              </div>
              <button type="button" onClick={() => setModalOpen(false)} aria-label={t('reserve.cancel')} className="rounded-full border border-zinc-700 p-2 text-zinc-300 hover:border-orange-500 hover:text-orange-400">
                <X size={18} weight="bold" />
              </button>
            </div>
            {confirmation ? (
              <div className="mt-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-black"><Check size={24} weight="bold" /></span>
                <h3 className="mt-3 text-xl font-black text-white">{t('reserve.success.title')}</h3>
                <p className="mt-1 text-sm text-zinc-400">{t('reserve.success.subtitle')}</p>
                <dl className="mt-5 space-y-2 rounded-xl border border-zinc-800 bg-zinc-950/60 p-4 text-start text-sm">
                  <div className="flex justify-between gap-4"><dt className="text-zinc-500">{t('reserve.success.refLabel')}</dt><dd className="font-bold text-orange-400">{confirmation.ref}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-zinc-500">{t('reserve.success.nameLabel')}</dt><dd className="font-bold text-white">{confirmation.name}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-zinc-500">{t('reserve.success.trimLabel')}</dt><dd className="font-bold text-white">{confirmation.trim}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-zinc-500">{t('reserve.success.dateLabel')}</dt><dd className="font-bold text-white">{confirmation.date}</dd></div>
                </dl>
                <p className="mt-3 text-xs font-bold text-orange-400">{t('reserve.demoNote')}</p>
                <button type="button" onClick={resetForm} className="mt-5 rounded-full bg-orange-500 px-5 py-2.5 text-sm font-bold text-black hover:bg-orange-400">
                  {t('reserve.success.newReservation')}
                </button>
              </div>
            ) : (
              <form onSubmit={submitReserve} className="mt-6 space-y-4" noValidate>
                <div>
                  <label htmlFor="gw-name" className="mb-1 block text-sm font-bold text-zinc-200">{t('reserve.nameLabel')}</label>
                  <input id="gw-name" type="text" value={formName} onChange={(e) => setFormName(e.target.value)} placeholder={t('reserve.namePh')} className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-orange-500 focus:outline-none" />
                  {errors.name && <p className="mt-1 text-xs font-semibold text-red-400">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="gw-contact" className="mb-1 block text-sm font-bold text-zinc-200">{t('reserve.contactLabel')}</label>
                  <input id="gw-contact" type="text" value={formContact} onChange={(e) => setFormContact(e.target.value)} placeholder={t('reserve.contactPh')} className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-orange-500 focus:outline-none" />
                  {errors.contact && <p className="mt-1 text-xs font-semibold text-red-400">{errors.contact}</p>}
                </div>
                <div>
                  <label htmlFor="gw-date" className="mb-1 block text-sm font-bold text-zinc-200">{t('reserve.dateLabel')}</label>
                  <input id="gw-date" type="date" value={formDate} onChange={(e) => setFormDate(e.target.value)} className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm text-white focus:border-orange-500 focus:outline-none" />
                  {errors.date && <p className="mt-1 text-xs font-semibold text-red-400">{errors.date}</p>}
                </div>
                <div>
                  <label htmlFor="gw-trim" className="mb-1 block text-sm font-bold text-zinc-200">{t('reserve.trimLabel')}</label>
                  <select id="gw-trim" value={trim} onChange={(e) => setTrim(e.target.value as TrimId)} className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm text-white focus:border-orange-500 focus:outline-none">
                    {TRIM_IDS.map((id) => (
                      <option key={id} value={id}>{t(`trims.${id}.name`)}</option>
                    ))}
                  </select>
                </div>
                <p className="text-xs font-bold text-orange-400">{t('reserve.demoNote')}</p>
                <div className="flex gap-3">
                  <button type="submit" className="flex-1 rounded-full bg-orange-500 px-4 py-3 text-sm font-bold text-black hover:bg-orange-400">{t('reserve.submit')}</button>
                  <button type="button" onClick={() => setModalOpen(false)} className="rounded-full border border-zinc-600 px-4 py-3 text-sm font-bold text-zinc-100 hover:border-orange-500">{t('reserve.cancel')}</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
