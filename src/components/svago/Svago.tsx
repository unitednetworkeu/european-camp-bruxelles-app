import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useLang, type L } from '../../i18n'
import { euQuiz, flags, mapPlaces, puzzles } from '../../data/svago'
import { EU_MAP, EU_KM_PER_PX, euProj } from '../../data/europeMap'
import { Quiz } from '../Quiz'
import { crosswords, type Crossword } from '../../data/crosswords'
import { loadMetImage } from '../tour/MetImage'

// ---------- utilità ----------
function shuffle<T>(a: T[]): T[] {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] }
  return b
}
function useBest(key: string, higherIsBetter = true) {
  const k = `ecb-best-${key}`
  const [best, setBest] = useState<number | null>(() => { try { const v = localStorage.getItem(k); return v ? Number(v) : null } catch { return null } })
  const submit = (v: number) => {
    if (best == null || (higherIsBetter ? v > best : v < best)) {
      setBest(v); try { localStorage.setItem(k, String(v)) } catch { /* ignore */ }
    }
  }
  return [best, submit] as const
}
const buzz = (p: number | number[]) => { try { navigator.vibrate?.(p) } catch { /* ignore */ } }

const tx = {
  title: { it: 'Svago', en: 'Fun & games' },
  intro: { it: 'Giochi sull’Europa, il Parlamento, Bruges e Gand: per il pullman, la fila o la sera in hotel.', en: 'Games about Europe, the Parliament, Bruges and Ghent: for the bus, the queue or the evening at the hotel.' },
  back: { it: 'Tutti i giochi', en: 'All games' },
  best: { it: 'Record', en: 'Best' },
  again: { it: 'Gioca ancora', en: 'Play again' },
  points: { it: 'punti', en: 'points' },
  moves: { it: 'mosse', en: 'moves' },
  time: { it: 'tempo', en: 'time' },
  done: { it: 'Completato!', en: 'Completed!' },
  next: { it: 'Avanti', en: 'Next' },
}

function Shell({ title, children }: { title: L; children: React.ReactNode }) {
  const { t } = useLang()
  const nav = useNavigate()
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <div className="space-y-4 p-4">
      <button onClick={() => nav('/svago')} className="text-sm font-semibold text-un">← {t(tx.back)}</button>
      <h1 className="font-display text-2xl font-bold text-navy">{t(title)}</h1>
      {children}
    </div>
  )
}

function fmt(s: number) { return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` }
function useTimer(running: boolean) {
  const [s, setS] = useState(0)
  useEffect(() => { if (!running) return; const i = setInterval(() => setS((x) => x + 1), 1000); return () => clearInterval(i) }, [running])
  return [s, setS] as const
}

// ---------- elenco giochi ----------
const games = [
  { to: '/svago/quiz-ue', e: '🇪🇺', t: { it: 'Quiz sul Parlamento Europeo', en: 'European Parliament quiz' }, d: { it: 'Pronto per l’emiciclo?', en: 'Ready for the hemicycle?' } },
  { to: '/svago/bandiere', e: '🏳️', t: { it: 'Bandiere d’Europa', en: 'Flags of Europe' }, d: { it: 'A tempo, come un vero delegato', en: 'Against the clock, like a real delegate' } },
  { to: '/svago/mappa', e: '🗺️', t: { it: 'Metti la capitale sulla mappa', en: 'Put the capital on the map' }, d: { it: 'Dov’è Lubiana? E Strasburgo?', en: 'Where’s Ljubljana? And Strasbourg?' } },
  { to: '/svago/cruciverba', e: '✏️', t: { it: 'Cruciverba', en: 'Crosswords' }, d: { it: 'Bruges, Gand e l’Unione Europea', en: 'Bruges, Ghent and the European Union' } },
  { to: '/svago/puzzle', e: '🧩', t: { it: 'Puzzle d’autore', en: 'Masterpiece puzzles' }, d: { it: 'Bruegel, Memling, Van Eyck', en: 'Bruegel, Memling, Van Eyck' } },
]

export function SvagoHome() {
  const { t } = useLang()
  return (
    <div className="space-y-3 p-4">
      <h1 className="font-display text-2xl font-bold text-navy">🎲 {t(tx.title)}</h1>
      <p className="text-sm text-slate-600">{t(tx.intro)}</p>
      <div className="grid grid-cols-2 gap-3">
        {games.map((g) => (
          <Link key={g.to} to={g.to} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
            <div className="text-3xl">{g.e}</div>
            <div className="mt-2 font-bold leading-tight text-navy">{t(g.t)}</div>
            <div className="mt-1 text-xs text-slate-500">{t(g.d)}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}

// ---------- 🧩 Puzzle ----------
export function PuzzleList() {
  const { t } = useLang()
  return (
    <Shell title={{ it: 'Puzzle d’autore', en: 'Masterpiece puzzles' }}>
      {puzzles.map((p) => (
        <Link key={p.id} to={`/svago/puzzle/${p.id}`} className="flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-black/5">
          <span className="text-3xl">🧩</span>
          <div><div className="font-bold text-navy">{t(p.title)}</div><div className="text-sm text-slate-500">{t(p.artist)}</div></div>
        </Link>
      ))}
      <p className="text-[11px] text-slate-400">The Metropolitan Museum of Art, Open Access (CC0)</p>
    </Shell>
  )
}

export function PuzzleGame() {
  const { id } = useParams()
  const { t } = useLang()
  const p = puzzles.find((x) => x.id === id) ?? puzzles[0]
  const [src, setSrc] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)
  const [n, setN] = useState(3)
  const [order, setOrder] = useState<number[]>([])
  const [sel, setSel] = useState<number | null>(null)
  const [moves, setMoves] = useState(0)
  const [peek, setPeek] = useState(false)
  const [ratio, setRatio] = useState(1)
  const solved = order.length > 0 && order.every((v, i) => v === i)
  const [s, setS] = useTimer(order.length > 0 && !solved)
  const [best, submit] = useBest(`puzzle-${p.id}-${n}`, false)

  useEffect(() => { loadMetImage(p.met, p.expect).then((i) => (i ? setSrc(i.src) : setFailed(true))) }, [p])
  useEffect(() => {
    if (!src) return
    const im = new Image(); im.onload = () => setRatio(im.naturalWidth / im.naturalHeight); im.src = src
  }, [src])
  const start = (size: number) => {
    setN(size); setMoves(0); setS(0); setSel(null)
    let o = shuffle(Array.from({ length: size * size }, (_, i) => i))
    while (o.every((v, i) => v === i)) o = shuffle(o)
    setOrder(o)
  }
  useEffect(() => { if (solved) { submit(moves); buzz([100, 50, 100]) } }, [solved])

  const tap = (pos: number) => {
    if (solved) return
    if (sel == null) { setSel(pos); return }
    if (sel !== pos) {
      const o = [...order];[o[sel], o[pos]] = [o[pos], o[sel]]; setOrder(o); setMoves((m) => m + 1)
    }
    setSel(null)
  }

  return (
    <Shell title={p.title}>
      <div className="text-sm text-slate-500">{t(p.artist)}</div>
      {failed && <p className="text-sm text-rose-600">{t({ it: 'Immagine non disponibile: serve la connessione la prima volta.', en: 'Image not available: you need a connection the first time.' })}</p>}
      {!src && !failed && <p className="text-sm text-slate-500">…</p>}
      {src && order.length === 0 && (
        <div className="space-y-3">
          <img src={src} alt={t(p.title)} className="w-full rounded-xl" />
          <div className="flex gap-2">
            <button onClick={() => start(3)} className="flex-1 rounded-xl bg-navy py-3 font-bold text-white">{t({ it: 'Facile 3×3', en: 'Easy 3×3' })}</button>
            <button onClick={() => start(4)} className="flex-1 rounded-xl bg-un py-3 font-bold text-white">{t({ it: 'Difficile 4×4', en: 'Hard 4×4' })}</button>
          </div>
        </div>
      )}
      {src && order.length > 0 && (
        <>
          <div className="flex items-center justify-between rounded-xl bg-navy px-4 py-2 text-sm text-white">
            <span>{moves} {t(tx.moves)}</span><span>⏱ {fmt(s)}</span>
            <button onPointerDown={() => setPeek(true)} onPointerUp={() => setPeek(false)} onPointerLeave={() => setPeek(false)}
              className="rounded-full bg-white/15 px-3 py-1 text-xs">👁 {t({ it: 'Tieni premuto per vedere', en: 'Hold to peek' })}</button>
          </div>
          <div className="relative w-full overflow-hidden rounded-xl bg-slate-200" style={{ aspectRatio: String(ratio) }}>
            {peek ? <img src={src} alt="" className="absolute inset-0 h-full w-full" /> : (
              <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${n}, 1fr)`, gridTemplateRows: `repeat(${n}, 1fr)` }}>
                {order.map((piece, pos) => (
                  <button key={pos} onClick={() => tap(pos)}
                    className={`relative transition ${sel === pos ? 'z-10 scale-95 ring-4 ring-taxi' : solved ? '' : 'ring-1 ring-white/60'}`}
                    style={{
                      backgroundImage: `url(${src})`,
                      backgroundSize: `${n * 100}% ${n * 100}%`,
                      backgroundPosition: `${((piece % n) / (n - 1)) * 100}% ${(Math.floor(piece / n) / (n - 1)) * 100}%`,
                    }} />
                ))}
              </div>
            )}
          </div>
          {solved && (
            <div className="rounded-2xl bg-emerald-50 p-4 text-center ring-1 ring-emerald-200">
              <div className="text-3xl">🏆</div>
              <div className="font-bold text-emerald-800">{t(tx.done)} {moves} {t(tx.moves)} · {fmt(s)}</div>
              {best != null && <div className="text-xs text-slate-500">{t(tx.best)}: {best} {t(tx.moves)}</div>}
              <p className="mt-2 text-sm text-slate-700">{t(p.detail)}</p>
              <button onClick={() => setOrder([])} className="mt-2 rounded-full bg-navy px-4 py-2 text-sm font-bold text-white">{t(tx.again)}</button>
            </div>
          )}
        </>
      )}
      <p className="text-[11px] text-slate-400">The Metropolitan Museum of Art, Open Access (CC0)</p>
    </Shell>
  )
}

// ---------- ✏️ Cruciverba ----------
export function CrosswordList() {
  const { t, lang } = useLang()
  const list = crosswords[lang ?? 'it']
  return (
    <Shell title={{ it: 'Cruciverba', en: 'Crosswords' }}>
      {list.map((_, i) => (
        <Link key={i} to={`/svago/cruciverba/${i}`} className="flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-black/5">
          <span className="text-3xl">✏️</span>
          <div className="font-bold text-navy">{t({ it: 'Cruciverba', en: 'Crossword' })} {i + 1}</div>
        </Link>
      ))}
    </Shell>
  )
}

function CrosswordBoard({ cw, storeKey }: { cw: Crossword; storeKey: string }) {
  const { t } = useLang()
  const cells = useMemo(() => {
    const m = new Map<string, { ch: string; num?: number; across?: number; down?: number }>()
    cw.entries.forEach((e, ei) => {
      for (let i = 0; i < e.answer.length; i++) {
        const r = e.row + (e.dir === 'D' ? i : 0), c = e.col + (e.dir === 'A' ? i : 0)
        const k = `${r},${c}`
        const cell = m.get(k) ?? { ch: e.answer[i] }
        if (i === 0) cell.num = e.num
        if (e.dir === 'A') cell.across = ei; else cell.down = ei
        m.set(k, cell)
      }
    })
    return m
  }, [cw])
  const [vals, setVals] = useState<Record<string, string>>(() => { try { return JSON.parse(localStorage.getItem(storeKey) || '{}') } catch { return {} } })
  const [active, setActive] = useState<number>(0)
  const [cursor, setCursor] = useState<string | null>(null)
  const [check, setCheck] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => { try { localStorage.setItem(storeKey, JSON.stringify(vals)) } catch { /* ignore */ } }, [vals])

  const entry = cw.entries[active]
  const cellsOf = (ei: number) => { const e = cw.entries[ei]; return Array.from({ length: e.answer.length }, (_, i) => `${e.row + (e.dir === 'D' ? i : 0)},${e.col + (e.dir === 'A' ? i : 0)}`) }
  const activeCells = cellsOf(active)
  const complete = [...cells.entries()].every(([k, c]) => vals[k] === c.ch)

  const pickCell = (k: string) => {
    const c = cells.get(k)!
    if (cursor === k && c.across != null && c.down != null) setActive(active === c.across ? c.down : c.across)
    else setActive(c.across != null && (c.down == null || cw.entries[active]?.dir === 'A') ? c.across : c.down!)
    setCursor(k); setCheck(false)
    input.current?.focus()
  }
  const type = (ch: string) => {
    if (!cursor) return
    if (ch === 'BACK') {
      const i = activeCells.indexOf(cursor)
      setVals((v) => ({ ...v, [cursor]: '' }))
      if (i > 0 && !vals[cursor]) setCursor(activeCells[i - 1])
      return
    }
    const letter = ch.toUpperCase().normalize('NFD').replace(/[^A-Z]/g, '')
    if (!letter) return
    setVals((v) => ({ ...v, [cursor]: letter }))
    const i = activeCells.indexOf(cursor)
    if (i >= 0 && i < activeCells.length - 1) setCursor(activeCells[i + 1])
  }
  const reveal = () => { if (cursor) { setVals((v) => ({ ...v, [cursor]: cells.get(cursor)!.ch })) } }

  const size = `min(calc((100vw - 2rem) / ${cw.w}), 34px)`
  const clues = (dir: 'A' | 'D') => cw.entries.map((e, i) => ({ e, i })).filter((x) => x.e.dir === dir).sort((a, b) => a.e.num - b.e.num)

  return (
    <div className="space-y-3">
      {entry && <div className="sticky top-14 z-10 rounded-xl bg-navy px-3 py-2 text-sm text-white shadow"><b>{entry.num} {entry.dir === 'A' ? '→' : '↓'}</b> {entry.clue}</div>}
      <div className="mx-auto grid w-max" style={{ gridTemplateColumns: `repeat(${cw.w}, ${size})` }}>
        {Array.from({ length: cw.h * cw.w }, (_, idx) => {
          const r = Math.floor(idx / cw.w), c = idx % cw.w, k = `${r},${c}`, cell = cells.get(k)
          if (!cell) return <div key={k} style={{ width: size, height: size }} />
          const v = vals[k] || ''
          const wrong = check && v && v !== cell.ch
          return (
            <button key={k} onClick={() => pickCell(k)} style={{ width: size, height: size }}
              className={`relative border border-slate-400 text-center font-bold uppercase leading-none ${k === cursor ? 'bg-taxi' : activeCells.includes(k) ? 'bg-sky-100' : 'bg-white'} ${wrong ? 'text-rose-600' : 'text-navy'}`}>
              {cell.num && <span className="absolute top-0 left-0.5 text-[7px] font-normal text-slate-500">{cell.num}</span>}
              <span className="text-[13px]">{v}</span>
            </button>
          )
        })}
      </div>
      <input ref={input} className="pointer-events-none fixed bottom-0 left-0 h-px w-px opacity-0" autoCapitalize="characters" autoCorrect="off" autoComplete="off" spellCheck={false}
        onKeyDown={(e) => { if (e.key === 'Backspace') { e.preventDefault(); type('BACK') } }}
        onChange={(e) => { const v = e.target.value; if (v) type(v.slice(-1)); e.target.value = '' }} />
      <div className="flex gap-2">
        <button onClick={() => setCheck(true)} className="flex-1 rounded-xl bg-navy py-2.5 text-sm font-bold text-white">✓ {t({ it: 'Controlla', en: 'Check' })}</button>
        <button onClick={reveal} disabled={!cursor} className="flex-1 rounded-xl bg-white py-2.5 text-sm font-bold text-navy ring-1 ring-black/10">💡 {t({ it: 'Aiuto lettera', en: 'Reveal letter' })}</button>
        <button onClick={() => { setVals({}); setCheck(false) }} className="rounded-xl bg-white px-3 text-sm ring-1 ring-black/10">↺</button>
      </div>
      {complete && <div className="rounded-2xl bg-emerald-50 p-4 text-center font-bold text-emerald-800 ring-1 ring-emerald-200">🏆 {t(tx.done)}</div>}
      {(['A', 'D'] as const).map((dir) => (
        <section key={dir} className="rounded-2xl bg-white p-3 ring-1 ring-black/5">
          <h2 className="mb-1 text-sm font-bold tracking-wide text-navy uppercase">{dir === 'A' ? t({ it: 'Orizzontali →', en: 'Across →' }) : t({ it: 'Verticali ↓', en: 'Down ↓' })}</h2>
          <ol className="space-y-1 text-sm">
            {clues(dir).map(({ e, i }) => {
              const ok = cellsOf(i).every((k) => vals[k] === cells.get(k)!.ch)
              return (
                <li key={i}>
                  <button onClick={() => { setActive(i); setCursor(cellsOf(i)[0]); setTimeout(() => input.current?.focus(), 0) }}
                    className={`text-left ${i === active ? 'font-semibold text-navy' : 'text-slate-700'} ${ok ? 'line-through opacity-50' : ''}`}>
                    <b>{e.num}.</b> {e.clue} <span className="text-slate-400">({e.answer.length})</span>
                  </button>
                </li>
              )
            })}
          </ol>
        </section>
      ))}
    </div>
  )
}

export function CrosswordGame() {
  const { n } = useParams()
  const { lang, t } = useLang()
  const l = lang ?? 'it'
  const i = Number(n) || 0
  const cw = crosswords[l][i] ?? crosswords[l][0]
  return (
    <Shell title={{ it: `Cruciverba ${i + 1}`, en: `Crossword ${i + 1}` }}>
      <p className="text-sm text-slate-600">{t({ it: 'Tocca una casella e scrivi. Tocca di nuovo per cambiare direzione.', en: 'Tap a square and type. Tap again to switch direction.' })}</p>
      <CrosswordBoard key={`${l}-${i}`} cw={cw} storeKey={`ecb-cw-${l}-${i}`} />
    </Shell>
  )
}

// ---------- 🇪🇺 Quiz sul Parlamento Europeo ----------
export function EuQuizGame() {
  const { t } = useLang()
  const [round, setRound] = useState(() => shuffle(euQuiz).slice(0, 10))
  const [k, setK] = useState(0)
  return (
    <Shell title={{ it: 'Quiz sul Parlamento Europeo', en: 'European Parliament quiz' }}>
      <p className="text-sm text-slate-600">{t({ it: '10 domande a caso su Parlamento, istituzioni e simboli dell’UE. Ogni partita è diversa!', en: '10 random questions on Parliament, institutions and EU symbols. Every game is different!' })}</p>
      <Quiz key={k} questions={round} onComplete={() => {}} />
      <button onClick={() => { setRound(shuffle(euQuiz).slice(0, 10)); setK(k + 1) }} className="w-full rounded-xl bg-white py-3 text-sm font-semibold text-navy ring-1 ring-black/10">🔀 {t({ it: 'Nuove domande', en: 'New questions' })}</button>
    </Shell>
  )
}

// ---------- 🏳️ Bandiere ----------
export function FlagsGame() {
  const { t, lang } = useLang()
  const l = lang ?? 'it'
  const ROUNDS = 10, SECS = 10
  const [round, setRound] = useState(() => shuffle(flags).slice(0, ROUNDS))
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [left, setLeft] = useState(SECS)
  const [score, setScore] = useState(0)
  const [best, submit] = useBest('flags')
  const q = round[i]
  const end = i >= ROUNDS
  const options = useMemo(() => q ? shuffle([q, ...shuffle(flags.filter((f) => f.e !== q.e)).slice(0, 3)]) : [], [q])
  useEffect(() => {
    if (end || picked) return
    if (left <= 0) { setPicked('timeout'); buzz([30, 40, 30]); return }
    const tm = setTimeout(() => setLeft((x) => x - 1), 1000); return () => clearTimeout(tm)
  }, [left, picked, end])
  useEffect(() => { if (end) submit(score) }, [end])
  const choose = (e: string) => {
    if (picked) return; setPicked(e)
    if (e === q.e) { setScore((s) => s + 10 + left * 2); buzz(60) } else buzz([30, 40, 30])
  }
  const next = () => { setI(i + 1); setPicked(null); setLeft(SECS) }
  return (
    <Shell title={{ it: 'Bandiere d’Europa', en: 'Flags of Europe' }}>
      {end ? (
        <div className="rounded-2xl bg-white p-6 text-center ring-1 ring-black/5">
          <div className="text-4xl">🇪🇺</div>
          <div className="mt-2 text-lg font-bold text-navy">{score} {t(tx.points)}</div>
          {best != null && <div className="text-xs text-slate-500">{t(tx.best)}: {best}</div>}
          <button onClick={() => { setRound(shuffle(flags).slice(0, ROUNDS)); setI(0); setScore(0); setPicked(null); setLeft(SECS) }} className="mt-3 rounded-full bg-navy px-4 py-2 text-sm font-bold text-white">{t(tx.again)}</button>
        </div>
      ) : (
        <>
          <div className="flex justify-between text-sm text-slate-500"><span>{i + 1}/{ROUNDS}</span><span>{score} {t(tx.points)}</span></div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-200"><div className="h-full bg-un transition-all" style={{ width: `${(left / SECS) * 100}%` }} /></div>
          <div className="py-4 text-center text-[96px] leading-none">{q.e}</div>
          <div className="grid grid-cols-2 gap-2">
            {options.map((o) => (
              <button key={o.e} onClick={() => choose(o.e)}
                className={`rounded-xl px-3 py-3 text-sm font-semibold ${picked ? (o.e === q.e ? 'bg-emerald-500 text-white' : o.e === picked ? 'bg-rose-500 text-white' : 'bg-slate-100 opacity-60') : 'bg-white ring-1 ring-black/10'}`}>
                {o[l]}
              </button>
            ))}
          </div>
          {picked && <button onClick={next} className="w-full rounded-xl bg-taxi py-3 font-bold text-navy">{picked === 'timeout' ? '⏰ ' : ''}{t(tx.next)} →</button>}
        </>
      )}
    </Shell>
  )
}

// ---------- 🗺️ Metti la capitale sulla mappa ----------
const MW = EU_MAP.w, MH = EU_MAP.h
const ROUNDS_MAP = 10

export function MapGame() {
  const { t } = useLang()
  const [round, setRound] = useState(() => shuffle(mapPlaces).slice(0, ROUNDS_MAP))
  const [i, setI] = useState(0)
  const [guess, setGuess] = useState<{ X: number; Y: number } | null>(null)
  const [score, setScore] = useState(0)
  const [best, submit] = useBest('map')
  const q = round[i]
  const end = i >= round.length
  useEffect(() => { if (end) submit(score) }, [end])
  const truth = q ? euProj(q.lat, q.lon) : null
  const km = guess && truth ? Math.hypot(guess.X - truth.X, guess.Y - truth.Y) * EU_KM_PER_PX : 0
  const pts = (d: number) => Math.max(0, Math.round(100 - d / 4))
  const tap = (e: React.MouseEvent<SVGSVGElement>) => {
    if (guess || end) return
    const r = e.currentTarget.getBoundingClientRect()
    const g = { X: ((e.clientX - r.left) / r.width) * MW, Y: ((e.clientY - r.top) / r.height) * MH }
    setGuess(g)
    const d = Math.hypot(g.X - truth!.X, g.Y - truth!.Y) * EU_KM_PER_PX
    setScore((s) => s + pts(d))
    buzz(d < 100 ? 80 : [30, 40, 30])
  }
  return (
    <Shell title={{ it: 'Metti la capitale sulla mappa', en: 'Put the capital on the map' }}>
      {end ? (
        <div className="rounded-2xl bg-white p-6 text-center ring-1 ring-black/5">
          <div className="text-4xl">🗺️</div>
          <div className="mt-2 text-lg font-bold text-navy">{score} / {round.length * 100} {t(tx.points)}</div>
          {best != null && <div className="text-xs text-slate-500">{t(tx.best)}: {best}</div>}
          <button onClick={() => { setRound(shuffle(mapPlaces).slice(0, ROUNDS_MAP)); setI(0); setScore(0); setGuess(null) }} className="mt-3 rounded-full bg-navy px-4 py-2 text-sm font-bold text-white">{t(tx.again)}</button>
        </div>
      ) : (
        <>
          <div className="flex justify-between text-sm text-slate-500"><span>{i + 1}/{round.length}</span><span>{score} {t(tx.points)}</span></div>
          <div className="rounded-xl bg-navy px-4 py-3 text-white">📍 {t({ it: 'Tocca dove si trova:', en: 'Tap where you’ll find:' })} <b>{t(q.name)}</b></div>
          <svg viewBox={`0 0 ${MW} ${MH}`} className="mx-auto block h-[58vh] w-auto max-w-full touch-manipulation rounded-xl bg-sky-200" onClick={tap}>
            <path d={EU_MAP.other} fill="#e7e3d8" stroke="#b6b0a2" strokeWidth="0.4" />
            <path d={EU_MAP.eu} fill="#fdf6d8" stroke="#8a9bb3" strokeWidth="0.5" />
            {guess && truth && (
              <g>
                <line x1={guess.X} y1={guess.Y} x2={truth.X} y2={truth.Y} stroke="#ef4444" strokeDasharray="3 3" />
                <circle cx={guess.X} cy={guess.Y} r="3.5" fill="#ef4444" />
                <circle cx={truth.X} cy={truth.Y} r="4.5" fill="#10b981" stroke="#fff" strokeWidth="1.5" />
              </g>
            )}
          </svg>
          <p className="text-center text-[11px] text-slate-400">{t({ it: 'In giallo i 27 Paesi dell’UE. Mappa: Natural Earth (pubblico dominio).', en: 'The 27 EU countries in yellow. Map: Natural Earth (public domain).' })}</p>
          {guess && (
            <div className="space-y-2 rounded-2xl bg-white p-4 text-center ring-1 ring-black/5">
              <div className="font-bold text-navy">{km < 60 ? '🎯 ' : ''}{Math.round(km)} km · +{pts(km)} {t(tx.points)}</div>
              {q.note && <p className="text-sm text-slate-600">{t(q.note)}</p>}
              <button onClick={() => { setI(i + 1); setGuess(null) }} className="w-full rounded-xl bg-taxi py-2.5 font-bold text-navy">{t(tx.next)} →</button>
            </div>
          )}
        </>
      )}
    </Shell>
  )
}
