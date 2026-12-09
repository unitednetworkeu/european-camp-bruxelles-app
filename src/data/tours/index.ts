import { bruges } from './bruges'
import { gand } from './gand'
import { stopPhotos } from './photos'
import type { Tour } from './types'

const withPhotos = (t: Tour): Tour => {
  const ph = stopPhotos[t.id] ?? {}
  const add = (st: Tour['stops'][number]) => (ph[st.id] ? { ...st, photos: ph[st.id] } : st)
  return { ...t, stops: t.stops.map(add), extras: t.extras.map(add) }
}

export const tours: Tour[] = [bruges, gand].map(withPhotos)
