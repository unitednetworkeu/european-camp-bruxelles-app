// Video della guida di Bruxelles, compressi per il telefono (720×1280, H.264) e pubblicati con l'app in public/video/.
// Originali: cartella "Hotspot Brux" di United Network (BRX_HOTSPOT_01…07).
const local = new Set([
  'bruxelles', 'grand-place', 'manneken-pis', 'murales', 'patatine', 'bruges', 'gand',
])

export function videoFile(id: string): { src: string; poster: string } | undefined {
  return local.has(id) ? { src: `/video/${id}.mp4`, poster: `/video/${id}.jpg` } : undefined
}

export const VIDEO_MB = 72
