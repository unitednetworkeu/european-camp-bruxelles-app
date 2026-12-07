import { createContext, useContext, useState, type ReactNode } from 'react'

export type Lang = 'it' | 'en'
export type L = { it: string; en: string }

const KEY = 'ecb-lang'

function readLang(): Lang | null {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'it' || v === 'en' ? v : null
  } catch {
    return null
  }
}

type Ctx = { lang: Lang | null; setLang: (l: Lang) => void; t: (s: L) => string }
const LangContext = createContext<Ctx>({ lang: 'it', setLang: () => {}, t: (s) => s.it })

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang | null>(readLang)
  const setLang = (l: Lang) => {
    setLangState(l)
    document.documentElement.lang = l
    try { localStorage.setItem(KEY, l) } catch { /* ignore */ }
  }
  const t = (s: L) => s[lang ?? 'it']
  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)

// Testi dell'interfaccia
export const ui = {
  appTitle: { it: 'Guida di Bruxelles, Bruges e Gand', en: 'Brussels, Bruges & Ghent Guide' },
  chooseLang: { it: 'Scegli la lingua', en: 'Choose your language' },
  home: { it: 'Home', en: 'Home' },
  videos: { it: 'Video', en: 'Videos' },
  tours: { it: 'Visite guidate', en: 'Guided tours' },
  fun: { it: 'Svago', en: 'Fun' },
  funCta: { it: 'Quiz sull’UE, bandiere, capitali, cruciverba e puzzle', en: 'EU quiz, flags, capitals, crosswords and puzzles' },
  videosIntro: {
    it: 'I luoghi di Bruxelles raccontati da United Network. Guarda il video e poi apri la scheda di approfondimento.',
    en: 'The places of Brussels told by United Network. Watch the video, then open the in-depth card.',
  },
  homeWelcome: {
    it: 'Benvenuti a Bruxelles, delegati! Qui trovate i video sui luoghi della capitale d’Europa, le visite guidate a piedi di Bruges e Gand e tanti giochi.',
    en: 'Welcome to Brussels, delegates! Here you’ll find videos about the places of Europe’s capital, walking tours of Bruges and Ghent and lots of games.',
  },
  videosCta: { it: 'I luoghi di Bruxelles, con scheda e quiz', en: 'The places of Brussels, with cards and quizzes' },
  toursCta: { it: 'Bruges · Gand: a piedi, con audioguida', en: 'Bruges · Ghent: on foot, with audio guide' },
  comingSoon: { it: 'In arrivo', en: 'Coming soon' },
  toursSoon: {
    it: 'Le visite guidate di Bruges e Gand sono in preparazione.',
    en: 'The guided tours of Bruges and Ghent are on the way.',
  },
  videoOffline: { it: 'Scarica i video per vederli offline', en: 'Download the videos to watch offline' },
  videoOfflineHint: { it: 'Circa {mb} MB: fallo con il wifi, poco prima del viaggio.', en: 'About {mb} MB: do it on wifi, shortly before the trip.' },
  videoOfflineDone: { it: 'Pronto! Video salvati sul telefono:', en: 'Ready! Videos saved on your phone:' },
  videoDl: { it: 'Download in corso…', en: 'Downloading…' },
  videoMore: { it: 'Scheda di approfondimento e quiz', en: 'Fact sheet and quiz' },
  videoSoon: { it: 'Il video sarà disponibile a breve', en: 'The video will be available soon' },
  deepDive: { it: 'Approfondimento', en: 'Deep dive' },
  keyDates: { it: 'Date chiave', en: 'Key dates' },
  didYouKnow: { it: 'Lo sapevi?', en: 'Did you know?' },
  munCorner: { it: 'Angolo del Parlamento', en: 'Parliament corner' },
  onSite: { it: 'Sul posto', en: 'On site' },
  quiz: { it: 'Mettiti alla prova', en: 'Test yourself' },
  correct: { it: 'Esatto!', en: 'Correct!' },
  wrong: { it: 'Non proprio…', en: 'Not quite…' },
  score: { it: 'Risposte giuste', en: 'Correct answers' },
  retry: { it: 'Riprova', en: 'Try again' },
  back: { it: 'Indietro', en: 'Back' },
  next: { it: 'Prossimo video', en: 'Next video' },
  done: { it: 'Completato', en: 'Completed' },
  videosSoon: { it: 'I video sono in arrivo: li aggiungeremo appena United Network li avrà montati.', en: 'The videos are on their way: we’ll add them as soon as United Network has edited them.' },
  watched: { it: 'video completati', en: 'videos completed' },
}
