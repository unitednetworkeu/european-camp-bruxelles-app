import type { L } from '../i18n'

export type QuizQ = { q: L; options: L[]; answer: number; why: L }

export type Video = {
  id: string
  emoji: string
  borough: L
  title: L
  hook: L
  youtubeId: string
  deepDive: L[]
  keyDates: { year: string; text: L }[]
  didYouKnow: L
  mun: L
  onSite: L
  quiz: QuizQ[]
}

// Le schede si scrivono quando arrivano i video di United Network sui luoghi di Bruxelles.
export const videos: Video[] = []
